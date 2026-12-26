#!/usr/bin/env bash
# Stage only the exact separately qualified CI payload. No activation on host.
set -euo pipefail
repo=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
deb=${1:?}; source=${2:?}
[[ $(sha256sum "$deb" | cut -d' ' -f1) = 0813b6cc4c87045d3d3b63ebf6de7b386d0727281360c3d2ea53936a55e75a6e ]] || { echo 'Unrecognized Kevin package' >&2; exit 1; }
[[ $(sha256sum "$source" | cut -d' ' -f1) = 9d00e6cd1b2917c63022664426c8f25e174644711882c1671894a60bb5e4d0d9 ]] || { echo 'Corresponding source mismatch' >&2; exit 1; }
mkdir -p "$repo/image/config/includes.chroot/tmp" "$repo/out"
install -m644 "$deb" "$repo/image/config/includes.chroot/tmp/southbag-kevin-candidate.deb"
install -m644 "$source" "$repo/out/southbag-inject_2.4.1+southbag.2.kevin1.ci3_source.tar.gz"
echo 'Staged exact input. Root boot hook activates only inside the image.'
