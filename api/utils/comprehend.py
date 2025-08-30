#!/usr/bin/env python3
"""
AWS Comprehend Medical Hello World

This script demonstrates how to use AWS Comprehend Medical to extract medical entities
from a PDF bloodwork report. It extracts text from the PDF and then uses the
DetectEntitiesV2 API to identify medical conditions, medications, test results,
and other relevant medical information.
"""

import boto3
import sys
from typing import Dict, List, Any, Optional
from pathlib import Path
import pdfplumber
from botocore.exceptions import ClientError, NoCredentialsError


class ComprehendMedicalAnalyzer:
    """A class to analyze medical text using AWS Comprehend Medical."""
    
    def __init__(self, region_name: str = 'us-west-2'):
        """
        Initialize the Comprehend Medical client.
        
        Args:
            region_name: AWS region to use for the service
        """
        try:
            self.client = boto3.client('comprehendmedical', region_name=region_name)
            self.region_name = region_name
        except NoCredentialsError:
            print("❌ AWS credentials not found. Please configure your AWS credentials.")
            print("You can use: aws configure, environment variables, or IAM roles.")
            sys.exit(1)
    
    def extract_text_from_pdf(self, pdf_path: str) -> str:
        """
        Extract text from a PDF file.
        
        Args:
            pdf_path: Path to the PDF file
            
        Returns:
            Extracted text content
        """
        try:
            with pdfplumber.open(pdf_path) as pdf:
                text_content = ""
                for page in pdf.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text_content += page_text + "\n"
                
                if not text_content.strip():
                    raise ValueError("No text could be extracted from the PDF")
                    
                return text_content.strip()
                
        except Exception as e:
            print(f"❌ Error extracting text from PDF: {e}")
            return ""
    
    def detect_medical_entities(self, text: str) -> Dict[str, Any]:
        """
        Detect medical entities in the provided text using AWS Comprehend Medical.
        
        Args:
            text: Medical text to analyze
            
        Returns:
            Dictionary containing detected entities and metadata
        """
        try:
            # AWS Comprehend Medical has a text limit, so we'll truncate if necessary
            max_text_length = 20000  # Conservative limit
            if len(text) > max_text_length:
                text = text[:max_text_length]
                print(f"⚠️  Text truncated to {max_text_length} characters due to API limits")
            
            response = self.client.detect_entities_v2(Text=text)
            return response
            
        except ClientError as e:
            error_code = e.response['Error']['Code']
            error_message = e.response['Error']['Message']
            print(f"❌ AWS Comprehend Medical error ({error_code}): {error_message}")
            return {}
        except Exception as e:
            print(f"❌ Unexpected error: {e}")
            return {}
    
    def format_entities_by_category(self, entities_response: Dict[str, Any]) -> Dict[str, List[Dict]]:
        """
        Format and group entities by category for better readability.
        
        Args:
            entities_response: Raw response from DetectEntitiesV2
            
        Returns:
            Dictionary with entities grouped by category
        """
        if not entities_response or 'Entities' not in entities_response:
            return {}
        
        categorized_entities = {
            'MEDICAL_CONDITION': [],
            'MEDICATION': [],
            'TEST_TREATMENT_PROCEDURE': [],
            'ANATOMY': [],
            'PROTECTED_HEALTH_INFORMATION': [],
            'BEHAVIORAL_ENVIRONMENTAL_SOCIAL': [],
            'TIME_EXPRESSION': []
        }
        
        for entity in entities_response['Entities']:
            category = entity.get('Category', 'UNKNOWN')
            
            formatted_entity = {
                'text': entity.get('Text', ''),
                'type': entity.get('Type', ''),
                'confidence': round(entity.get('Score', 0.0), 3),
                'traits': [trait.get('Name', '') for trait in entity.get('Traits', [])],
                'attributes': []
            }
            
            # Add attributes if present
            for attr in entity.get('Attributes', []):
                formatted_attr = {
                    'text': attr.get('Text', ''),
                    'type': attr.get('Type', ''),
                    'confidence': round(attr.get('Score', 0.0), 3)
                }
                formatted_entity['attributes'].append(formatted_attr)
            
            if category in categorized_entities:
                categorized_entities[category].append(formatted_entity)
        
        # Remove empty categories
        return {k: v for k, v in categorized_entities.items() if v}
    