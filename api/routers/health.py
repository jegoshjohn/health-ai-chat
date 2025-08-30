from fastapi import APIRouter, UploadFile, Depends
from ..models import User, FileUploadResponse, AIRecommendationsResponse, HealthRecommendation, BloodworkResults
from ..auth import get_current_user

from fastapi import File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
import tempfile
import os
from pathlib import Path
from ..utils.comprehend import ComprehendMedicalAnalyzer

router = APIRouter(prefix="/health", tags=["health"])

analyzer = ComprehendMedicalAnalyzer()

@router.get("/ai/recommendations")
async def get_ai_recommendations(
    user: User = Depends(get_current_user)
) -> AIRecommendationsResponse:
    """Get AI-powered health recommendations"""
    return AIRecommendationsResponse(
        user_id=user.id,
        recommendations=[
            HealthRecommendation(
                type="exercise",
                title="Increase Cardio",
                description="Aim for 30 minutes of moderate cardio daily"
            )
        ]
    )

@router.post("/comprehend")
async def comprehend(file: UploadFile = File(...)):
    """
    Upload and analyze a PDF medical report.
    
    Args:
        file: PDF file to analyze
        
    Returns:
        JSON response with medical entity analysis results
    """
    try:
        # Validate file type
        if not file.filename.lower().endswith('.pdf'):
            raise HTTPException(
                status_code=400, 
                detail="Only PDF files are supported"
            )
        
        # Check file size (limit to 10MB)
        if file.size and file.size > 10 * 1024 * 1024:
            raise HTTPException(
                status_code=400,
                detail="File size must be less than 10MB"
            )
        
        # Save uploaded file to temporary location
        with tempfile.NamedTemporaryFile(delete=False, suffix='.pdf') as temp_file:
            content = await file.read()
            temp_file.write(content)
            temp_file_path = temp_file.name
        
        try:
            # Analyze the PDF using our existing analyzer
            print(f"🔍 Processing uploaded PDF: {file.filename}")
            
            # Extract text from PDF
            text_content = analyzer.extract_text_from_pdf(temp_file_path)
            
            if not text_content:
                raise HTTPException(
                    status_code=400,
                    detail="Could not extract text from the PDF. Please ensure it contains readable text."
                )
            
            # Detect medical entities
            entities_response = analyzer.detect_medical_entities(text_content)
            
            if not entities_response:
                raise HTTPException(
                    status_code=500,
                    detail="Failed to analyze text with AWS Comprehend Medical"
                )
            
            # Format results
            categorized_entities = analyzer.format_entities_by_category(entities_response)
            
            # Calculate summary
            total_entities = sum(len(entities) for entities in categorized_entities.values())
            
            # Prepare response
            response_data = {
                "filename": file.filename,
                "file_size_bytes": len(content),
                "text_length_characters": len(text_content),
                "analysis_summary": {
                    "total_entities": total_entities,
                    "categories_found": len(categorized_entities),
                    "categories": list(categorized_entities.keys())
                },
                "entities": categorized_entities,
                "raw_response": entities_response  # Include raw AWS response for debugging
            }
            
            return JSONResponse(content=response_data)
            
        finally:
            if os.path.exists(temp_file_path):
                os.unlink(temp_file_path)
                
    except HTTPException:
        # Re-raise HTTP exceptions
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )
