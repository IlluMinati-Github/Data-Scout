# /backend/app/core/verifier.py

from urllib.parse import urlparse

def get_source_score(url: str) -> int:
    """
    Scores a source based on its domain. 
    This is a simplified, rule-based approach for demonstration.
    
    A more advanced system would use a pre-trained model or a large
    database of known high-authority sources.
    """
    
    parsed_url = urlparse(url)
    domain = parsed_url.netloc.lower()
    
    # Check for known high-authority domains
    if any(d in domain for d in ['.gov', '.edu', 'worldbank.org', 'reuters.com', 'un.org', 'who.int', 'nasa.gov']):
        return 95
    
    # Check for known medium-authority domains
    if any(d in domain for d in ['wikipedia.org', 'forbes.com', 'bloomberg.com', 'nytimes.com']):
        return 75
    
    # Check for domains often associated with blogs, personal sites, or questionable sources
    if any(d in domain for d in ['blogspot.com', 'medium.com', 'wordpress.com']):
        return 40
        
    # Default score for other domains
    return 60