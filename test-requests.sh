#!/usr/bin/env bash
URL=${URL:-http://localhost:3000}

run() {
  echo "\$ $*"
  "$@"
  echo
  echo
}

run curl -s "$URL/posts"
run curl -s "$URL/posts/1"
run curl -s -X POST "$URL/posts" -H "Content-Type: application/json" -d '{"name":"My new post","content":"Posted with curl"}'
run curl -s -X PUT "$URL/posts/3" -H "Content-Type: application/json" -d '{"content":"Edited content"}'
run curl -s -X POST "$URL/posts/3/comments" -H "Content-Type: application/json" -d '{"comment":"Great post!"}'
run curl -s "$URL/posts/3/comments"
run curl -s -X DELETE "$URL/posts/2"
run curl -s "$URL/posts/99"
run curl -s -X POST "$URL/posts" -H "Content-Type: application/json" -d '{"name":"missing content"}'
