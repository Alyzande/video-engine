import sys
sys.path.insert(0, "audio")
import numpy as np
import tts_google as T
st = T.st
voices = ["ru-ru-podcaster-1", "erinome", "despina", "sulafat", "ru-ru-concierge-1"]
text = "Шаг второй, обновление: каждый центроид смещается к среднему своих точек. Сумма квадратов расстояний падает с 407 до 249."
parts = []
for v in voices:
    y = T.trim(T.synthesize(text, v, "ru"))
    parts += [y, np.zeros(int(1.0 * st.SR), np.float32)]
    print(v, round(len(y) / st.SR, 1), "s")
st.write_wav(T.ROOT / "out" / "audition" / "ru-voices.wav", np.concatenate(parts))
