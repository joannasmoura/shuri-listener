# app/recorder.py

import sounddevice as sd
import soundfile as sf
import threading

samplerate = 16000
channels = 1
filename = "sessions/last.wav"
duration = 999  # big number; we stop manually
recording = []
thread = None
recording_flag = False

def _record():
    global recording
    print("Recording started...")
    with sf.SoundFile(filename, mode='w', samplerate=samplerate, channels=channels) as file:
        def callback(indata, frames, time, status):
            if status:
                print(status)
            if recording_flag:
                file.write(indata)

        with sd.InputStream(samplerate=samplerate, channels=channels, callback=callback):
            while recording_flag:
                sd.sleep(200)

def start_recording():
    global thread, recording_flag
    recording_flag = True
    thread = threading.Thread(target=_record)
    thread.start()

def stop_recording():
    global recording_flag
    recording_flag = False
    if thread:
        thread.join()
    print("Recording stopped.")