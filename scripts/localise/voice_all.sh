cd "$(dirname "$0")/../.."
declare -A V=([fr]=fr-fr-tutor-5 [de]=de-de-tutor-8 [ru]=ru-ru-podcaster-1)
for l in gd pr dtree leak pca logreg scaling overfit knn forest cv cm gb neuron; do for g in fr de ru; do
  echo "=== $l $g"
  timeout 900 python3 audio/tts_google.py render --lesson $l --lang $g --voice-name ${V[$g]} 2>&1 | grep -v suspicious | tail -3
  timeout 500 python3 audio/check_transcript.py --lesson $l --lang $g 2>&1 | tail -6
done; done
echo ALLDONE
