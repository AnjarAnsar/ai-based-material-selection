def extract_parameters(user_text):

    text = user_text.lower()

    params = {
        "hardness": 50,
        "density": 7.0,
        "temperature": 25,
        "load": 100,
        "speed": 300
    }

    # SPEED
    if "high speed" in text:
        params["speed"] = 900

    elif "low speed" in text:
        params["speed"] = 200

    # TEMPERATURE
    if "high temperature" in text:
        params["temperature"] = 600

    elif "low temperature" in text:
        params["temperature"] = 50

    # DENSITY
    if "lightweight" in text:
        params["density"] = 2.7

    elif "heavy" in text:
        params["density"] = 8.0

    # LOAD
    if "heavy load" in text:
        params["load"] = 500

    elif "low load" in text:
        params["load"] = 100

    # HARDNESS
    if "hard" in text:
        params["hardness"] = 80

    elif "soft" in text:
        params["hardness"] = 30

    return params