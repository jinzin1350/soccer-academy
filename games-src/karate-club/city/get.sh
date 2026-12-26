# get.sh repo name... : the zip from the repo itself, or from its release
r=$1; shift; for k in "$@"; do n=polyhaven-$k; [ -d a/$k ] && continue; z=a/$k.zip
 p=$(git -C $r ls-tree --name-only HEAD $n/ 2>/dev/null | grep zip | head -1); if [ -n "$p" ]; then git -C $r show HEAD:$p > $z; else curl -sL --max-time 250 -o $z https://github.com/sigco3111/$r/releases/download/$n-v1/$n.zip; fi
 mkdir -p a/$k; unzip -qo $z -d a/$k 2>/dev/null && rm $z && echo "$k $(du -sh a/$k | cut -f1)" || { echo "FAIL $k $(stat -c%s $z)"; rmdir a/$k; }; done
