import os
import re

def rename_sequence(directory):
    files = [f for f in os.listdir(directory) if f.endswith('.png') or f.endswith('.webp')]
    # Sort by the number in the filename frame_XX
    files.sort(key=lambda x: int(re.search(r'frame_(\d+)', x).group(1)))
    
    for i, filename in enumerate(files):
        ext = os.path.splitext(filename)[1]
        new_name = f"frame_{i:03d}{ext}"
        old_path = os.path.join(directory, filename)
        new_path = os.path.join(directory, new_name)
        os.rename(old_path, new_path)
        print(f"Renamed {filename} -> {new_name}")

rename_sequence('public/sequence1')
rename_sequence('public/sequence2')
