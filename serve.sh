#!/bin/sh
# -----------------------------------------------------------------------------
# serve.sh: run the website locally at http://localhost:4000
#
# Usage:  ./serve.sh                 # live reload on save
#         ./serve.sh --unpublished   # also show hidden pages (the research topic pages)
#
# Author:  D. C. Ribeiro
# Created: December 2026
# -----------------------------------------------------------------------------

cd "$(dirname "$0")" || exit 1
exec bundle exec jekyll serve --livereload "$@"
