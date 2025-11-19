import cv2
import numpy as np
import os
import json
import sys
from pathlib import Path

# Detect clutch moments based on optical flow and motion analysis
def detect_clutch_moments(video_path, sensitivity=0.5):
    """
    Detect high-action moments in video using optical flow
    """
    try:
        cap = cv2.VideoCapture(video_path)
        fps = int(cap.get(cv2.CAP_PROP_FPS))
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        
        clutch_moments = []
        prev_frame = None
        motion_history = []
        
        frame_count = 0
        
        while True:
            ret, frame = cap.read()
            if not ret:
                break
            
            # Resize for faster processing
            frame = cv2.resize(frame, (640, 480))
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            
            if prev_frame is not None:
                # Calculate optical flow
                flow = cv2.calcOpticalFlowFarneback(
                    prev_frame, gray, None, 0.5, 3, 15, 3, 5, 1.2, 0
                )
                
                # Calculate magnitude of motion
                mag, _ = cv2.cartToPolar(flow[..., 0], flow[..., 1])
                motion_intensity = np.mean(mag)
                motion_history.append({
                    'frame': frame_count,
                    'intensity': motion_intensity,
                    'timestamp': frame_count / fps
                })
            
            prev_frame = gray
            frame_count += 1
        
        cap.release()
        
        # Find peaks in motion history
        if len(motion_history) > 0:
            intensities = np.array([m['intensity'] for m in motion_history])
            threshold = np.mean(intensities) + (np.std(intensities) * sensitivity)
            
            # Find continuous regions above threshold
            above_threshold = intensities > threshold
            
            in_clutch = False
            clutch_start = 0
            
            for i, is_high in enumerate(above_threshold):
                if is_high and not in_clutch:
                    clutch_start = i
                    in_clutch = True
                elif not is_high and in_clutch:
                    clutch_moments.append({
                        'startTime': max(0, clutch_start / fps - 5),
                        'endTime': min(total_frames / fps, i / fps + 5),
                        'duration': 45,
                        'intensity': float(np.mean(intensities[clutch_start:i])),
                        'confidence': 0.8
                    })
                    in_clutch = False
        
        return clutch_moments[:5]  # Return top 5 moments
        
    except Exception as e:
        print(f"Error in clutch detection: {str(e)}", file=sys.stderr)
        return []

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps([]))
        sys.exit(0)
    
    frames_dir = sys.argv[1]
    video_path = sys.argv[2] if len(sys.argv) > 2 else None
    
    if video_path and os.path.exists(video_path):
        moments = detect_clutch_moments(video_path)
        for moment in moments:
            print(json.dumps(moment))
    else:
        print(json.dumps([]))
