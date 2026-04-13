import json
import random

# Datos base realistas
first_names = [
    "James",
    "Maria",
    "John",
    "Laura",
    "David",
    "Ana",
    "Robert",
    "Sofia",
    "Michael",
    "Elena",
]
last_names = [
    "Smith",
    "Johnson",
    "Brown",
    "Garcia",
    "Martinez",
    "Lopez",
    "Wilson",
    "Anderson",
    "Thomas",
    "Taylor",
]

institutions = [
    "Medical Center",
    "Research Institute",
    "University Hospital",
    "Clinical Research Hub",
    "Health Sciences Center",
]

cities = [
    {"city": "Houston", "state": "TX", "country": "USA"},
    {"city": "Boston", "state": "MA", "country": "USA"},
    {"city": "San Francisco", "state": "CA", "country": "USA"},
    {"city": "New York", "state": "NY", "country": "USA"},
    {"city": "Chicago", "state": "IL", "country": "USA"},
    {"city": "London", "state": "Greater London", "country": "UK"},
    {"city": "Oxford", "state": "Oxfordshire", "country": "UK"},
    {"city": "Berlin", "state": "Berlin", "country": "Germany"},
    {"city": "Toronto", "state": "ON", "country": "Canada"},
    {"city": "Barcelona", "state": "Catalonia", "country": "Spain"},
]

site_types = ["Academic Center", "Hospital", "Private Clinic", "Research Institute"]

specialties_pool = [
    "Oncology",
    "Immunotherapy",
    "Neurology",
    "Genetics",
    "Cardiology",
    "Endocrinology",
    "Dermatology",
    "Molecular Biology",
    "Hematology",
    "Cellular Therapy",
]

researcher_specialties = [
    "Hematology-Oncology",
    "Molecular Immunology",
    "Cellular Therapy",
    "Neurology",
    "Genetics",
    "Cardiology",
]


def random_name():
    return f"{random.choice(first_names)} {random.choice(last_names)}"


def random_specialties():
    count = random.randint(1, 3)
    return list(set(random.choice(specialties_pool) for _ in range(count)))


def generate_sites(count=10000):
    sites = []

    for i in range(1, count + 1):
        loc = random.choice(cities)

        site = {
            "id": f"SITE-{str(i).zfill(5)}",
            "name": f"{random.choice(institutions)} {loc['city']}",
            "type": random.choice(site_types),
            "city": loc["city"],
            "state": loc["state"],
            "country": loc["country"],
            "specialties": random_specialties(),
            "activeTrialsCount": random.randint(0, 500),
        }

        sites.append(site)

    return sites


def generate_researchers(sites, count=10000):
    researchers = []

    for i in range(1, count + 1):
        site = random.choice(sites)

        researcher = {
            "id": f"RES-{str(i).zfill(5)}",
            "fullName": f"Dr. {random_name()}",
            "specialty": random.choice(researcher_specialties),
            "affiliatedSiteId": site["id"],
            "expertiseCodes": [str(394000000 + random.randint(0, 999999))],
            "availabilityStatus": random.choice(["Active", "Waitlist", "Inactive"]),
        }

        researchers.append(researcher)

    return researchers


# Generación de datos
sites = generate_sites(10000)
researchers = generate_researchers(sites, 10000)

# Exportación a JSON
with open("sites.json", "w", encoding="utf-8") as f:
    json.dump(sites, f, indent=2)

with open("researchers.json", "w", encoding="utf-8") as f:
    json.dump(researchers, f, indent=2)

print("✅ Archivos generados: sites.json y researchers.json")
