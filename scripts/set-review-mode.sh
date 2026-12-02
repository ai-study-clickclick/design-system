#!/usr/bin/env bash
# 리뷰 모드 바꾸기: main에 합치는 데 필요한 승인 인원을 GitHub 설정(ruleset main-protection)에서 바꾼다
# 사용: scripts/set-review-mode.sh normal   # 평소: 승인 2명
#       scripts/set-review-mode.sh busy     # 바쁜 기간: 승인 1명
#       scripts/set-review-mode.sh          # 지금 설정만 보기
# 저장소 관리자 권한이 있는 사람만 바꿀 수 있다. 바꾼 뒤 PROGRESS.md "리뷰 모드" 줄도 같은 PR에서 고친다(.claude/rules/git.md "리뷰 모드")
set -euo pipefail

REPO="ai-study-clickclick/design-system"
RULESET_NAME="main-protection"

id=$(gh api "repos/$REPO/rulesets" --jq ".[] | select(.name == \"$RULESET_NAME\") | .id")
if [ -z "$id" ]; then
  echo "ruleset $RULESET_NAME을 찾지 못했다" >&2
  exit 1
fi

current=$(gh api "repos/$REPO/rulesets/$id" --jq '.rules[] | select(.type == "pull_request") | .parameters.required_approving_review_count')

case "${1:-}" in
  normal) want=2 ;;
  busy) want=1 ;;
  "") echo "지금 필요한 승인: ${current}명"; exit 0 ;;
  *) echo "normal 또는 busy만 쓸 수 있다" >&2; exit 1 ;;
esac

if [ "$current" = "$want" ]; then
  echo "이미 승인 ${want}명이다. 바꿀 것이 없다"
  exit 0
fi

# 다른 규칙은 그대로 두고 승인 인원만 바꿔 다시 저장한다
gh api "repos/$REPO/rulesets/$id" \
  | jq --argjson n "$want" '{name, target, enforcement, conditions, bypass_actors, rules: [.rules[] | if .type == "pull_request" then .parameters.required_approving_review_count = $n else . end]}' \
  | gh api -X PUT "repos/$REPO/rulesets/$id" --input - --jq '.rules[] | select(.type == "pull_request") | .parameters.required_approving_review_count' \
  | xargs -I{} echo "승인 ${current}명 → {}명으로 바꿨다"
