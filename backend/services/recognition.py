import random

class RecognitionService:
    def recognize_face(self, image_bytes):
        """
        Placeholder for face recognition logic.
        Returns a dummy student_id and confidence score.
        """
        # Simulate processing time
        # time.sleep(0.5)
        
        # Simulate success/fail
        # Return a random student ID from 1 to 10 (assuming we have students)
        # or None if no face detected.
        
        # logical placeholder: always return a dummy match for now
        # In real system, load model here.
        
        return {
            "match": True,
            "student_id": 1, # Dummy ID
            "confidence": round(random.uniform(0.85, 0.99), 2),
            "name": "John Doe" # Dummy name
        }

recognition_service = RecognitionService()
