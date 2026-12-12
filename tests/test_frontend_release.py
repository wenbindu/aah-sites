import os
import shutil
import subprocess
from pathlib import Path

PROJECT_ROOT = Path(__file__).parent.parent
SOURCE_DIR = PROJECT_ROOT / "site"
BUILD_DIR = PROJECT_ROOT / "build" / "frontend"


def _release_files(root: Path) -> dict[Path, bytes]:
    return {
        path.relative_to(root): path.read_bytes()
        for path in root.rglob("*")
        if path.is_file() and path.name not in {".DS_Store", "README.md"}
    }


def test_committed_frontend_build_matches_static_site_source() -> None:
    if not SOURCE_DIR.exists():
        return
    assert (BUILD_DIR / "index.html").is_file()
    assert _release_files(BUILD_DIR) == _release_files(SOURCE_DIR)


def test_ubuntu_release_and_rollback(tmp_path: Path) -> None:
    # Exercise real rsync and directory moves in an isolated server layout.
    web_root = tmp_path / "www"
    target = web_root / "clock"
    backups = tmp_path / "backups"
    fake_bin = tmp_path / "bin"
    fake_bin.mkdir()
    trace = tmp_path / "trace"
    for command in ("nginx", "systemctl", "flock"):
        path = fake_bin / command
        path.write_text(
            """#!/usr/bin/env bash
echo "$(basename "$0") $*" >> "$DEPLOY_TRACE"
if [[ "$*" == "$FAIL_ONCE" && ! -f "$DEPLOY_TRACE.failed" ]]; then
  touch "$DEPLOY_TRACE.failed"
  exit 1
fi
"""
        )
        path.chmod(0o755)

    script = (PROJECT_ROOT / "site-deploy.sh").read_text()
    assert "target_dir=/var/www/clock" in script
    assert "backup_root=/var/backups/clock" in script
    script = script.replace("/var/www", str(web_root))
    script = script.replace("/var/backups/clock", str(backups))
    script = script.replace("/run/lock/", str(tmp_path) + "/")
    script = script.replace("$EUID", "0").replace('export PATH="', f'export PATH="{fake_bin}:')
    (tmp_path / "site-deploy.sh").write_text(script)
    shutil.copy(PROJECT_ROOT / "service.sh", tmp_path)
    shutil.copytree(SOURCE_DIR, tmp_path / "site")

    def git(*args: str) -> None:
        subprocess.run(
            ["git", "-c", "user.name=Test", "-c", "user.email=test@example.org", *args],
            cwd=tmp_path,
            check=True,
        )

    git("init", "-q")
    git("add", "site")
    git("commit", "-qm", "First release")
    git("tag", "clock-test-1")
    git("checkout", "--detach", "clock-test-1")
    (tmp_path / "site/index.html").write_text("uncommitted content")
    (tmp_path / "site/untracked.html").write_text("untracked content")

    def deploy(fail_once: str = "", *, build_error: bool = False) -> str:
        trace.write_text("")
        (tmp_path / "trace.failed").unlink(missing_ok=True)
        result = subprocess.run(
            ["./service.sh"],
            cwd=tmp_path,
            env=dict(os.environ, DEPLOY_TRACE=str(trace), FAIL_ONCE=fail_once),
            capture_output=True,
            text=True,
        )
        expected_failure = bool(fail_once) or build_error
        assert (result.returncode != 0) == expected_failure, result.stdout + result.stderr
        if build_error:
            assert "缺少发布文件 assets/site.js" in result.stderr
        elif not fail_once:
            for phase in range(1, 6):
                assert f"[{phase}/5 " in result.stdout
            assert "clock-test-1" in result.stdout
            assert str(target) in result.stdout
        return trace.read_text()

    deploy("reload nginx")
    assert not target.exists()
    assert not backups.exists()

    calls = deploy()
    assert "nginx -t\nsystemctl reload nginx\nsystemctl is-active --quiet nginx" in calls
    assert _release_files(target) == _release_files(SOURCE_DIR)
    assert not (target / "README.md").exists()
    assert target.stat().st_mode & 0o777 == 0o755
    assert (target / "index.html").stat().st_mode & 0o777 == 0o644
    assert not backups.exists()

    (target / "obsolete.jpg").write_bytes(b"old photo")
    old_site = _release_files(target)
    assert "reload" not in deploy("-t")
    assert _release_files(target) == old_site
    assert not backups.exists()

    deploy()
    assert _release_files(target) == _release_files(SOURCE_DIR)
    assert not (target / "README.md").exists()
    (saved,) = backups.glob("*/clock")
    assert _release_files(saved) == old_site

    for failure in ("reload nginx", "is-active --quiet nginx"):
        (target / "index.html").write_text(f"Before {failure}")
        prior = _release_files(target)
        assert deploy(failure).count("systemctl reload nginx") == 2
        assert _release_files(target) == prior
        assert prior in [_release_files(path) for path in backups.glob("*/clock")]

    (tmp_path / "site/assets/site.js").unlink()
    git("add", "-u")
    git("commit", "-qm", "Incomplete site")
    git("tag", "clock-test-2")
    assert "reload" not in deploy(build_error=True)
    assert _release_files(target) == prior
    assert len(list(backups.glob("*/clock"))) == 4
    git("checkout", "--detach", "clock-test-1")
    deploy()
    assert _release_files(target) == _release_files(SOURCE_DIR)
    assert not list(web_root.glob(".clock-deploy.*"))
