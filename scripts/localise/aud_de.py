import sys
sys.path.insert(0, "audio")
import numpy as np
import tts_google as T
st = T.st
voices = ["de-de-tutor-8", "de-de-tutor-2", "de-de-tutor-10", "de-de-tutor-9", "de-de-storyteller-1"]
text = "Schritt zwei, Aktualisieren: Jeder Zentroid wandert zum Mittelwert seiner Punkte. Die Summe der quadrierten Abstände sinkt von 407 auf 249."
parts = []
for v in voices:
    y = T.trim(T.synthesize(text, v, "de"))
    parts += [y, np.zeros(int(1.0 * st.SR), np.float32)]
    print(v, round(len(y) / st.SR, 1), "s")
st.write_wav(T.ROOT / "out" / "audition" / "de-voices.wav", np.concatenate(parts))
