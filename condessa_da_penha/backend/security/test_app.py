#!/usr/bin/env python3
import asyncio
import sys
sys.path.insert(0, '.')

from fastapi.testclient import TestClient
from main import app

def test_health_check():
    """Test health check endpoint"""
    client = TestClient(app)
    response = client.get("/health")
    print(f"Health check status: {response.status_code}")
    print(f"Health check response: {response.json()}")
    assert response.status_code == 200 or response.status_code == 503
    print("Health check test passed")

def test_root():
    """Test root endpoint"""
    client = TestClient(app)
    response = client.get("/")
    print(f"Root status: {response.status_code}")
    print(f"Root response: {response.json()}")
    assert response.status_code == 200
    print("Root endpoint test passed")

if __name__ == "__main__":
    try:
        print("Testing application endpoints...")
        test_root()
        test_health_check()
        print("\nAll tests passed")
    except Exception as e:
        print(f"\nTest failed: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
