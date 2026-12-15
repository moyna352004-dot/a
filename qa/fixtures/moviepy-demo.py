from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from moviepy import VideoFileClip, ImageClip, CompositeVideoClip

source = Path("source.mp4")
output = Path("moviepy-final.mp4")
clip = VideoFileClip(str(source))
try:
    clip = clip.resized((720, 1280))
    overlay = Image.new("RGBA", (720, 1280), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    font = ImageFont.truetype(
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 34
    )
    text = "Edited with MoviePy 2.1.2"
    bounds = draw.textbbox((0, 0), text, font=font)
    text_width = bounds[2] - bounds[0]
    text_height = bounds[3] - bounds[1]
    x = (720 - text_width) // 2
    draw.rounded_rectangle(
        (x - 22, 96, x + text_width + 22, 96 + text_height + 30),
        radius=16,
        fill=(0, 0, 0, 170),
    )
    draw.text((x, 108), text, font=font, fill=(255, 255, 255, 255))
    title = ImageClip(np.array(overlay)).with_duration(clip.duration)
    title = title.with_position((0, 0))
    final = CompositeVideoClip([clip, title], size=(720, 1280))
    final.write_videofile(
        str(output),
        fps=30,
        codec="libx264",
        audio_codec="aac",
        bitrate="1800k",
        logger=None,
    )
    final.close()
finally:
    clip.close()
