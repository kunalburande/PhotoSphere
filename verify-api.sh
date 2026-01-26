#!/bin/bash
# API Verification Script - Run this after starting backend and seeding DB

API_URL="http://localhost:5000/api"
TEST_RESULTS=()

echo "========================================"
echo "Photography Platform API Verification"
echo "========================================"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to test endpoint
test_endpoint() {
    local method=$1
    local endpoint=$2
    local data=$3
    local expected_code=$4
    local description=$5

    echo "Testing: $description"
    echo "  Request: $method $endpoint"
    
    if [ -z "$data" ]; then
        response=$(curl -s -w "\n%{http_code}" -X "$method" "$API_URL$endpoint")
    else
        response=$(curl -s -w "\n%{http_code}" -X "$method" "$API_URL$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data")
    fi
    
    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | head -n-1)
    
    if [ "$http_code" = "$expected_code" ]; then
        echo -e "  Status: ${GREEN}✓ $http_code${NC}"
        TEST_RESULTS+=("✓ $description")
    else
        echo -e "  Status: ${RED}✗ $http_code (expected $expected_code)${NC}"
        TEST_RESULTS+=("✗ $description (got $http_code)")
    fi
    echo ""
}

# Test 1: Get all products
test_endpoint "GET" "/products" "" "200" "Get all products"

# Test 2: Get products with filter
test_endpoint "GET" "/products?category=portrait&limit=5" "" "200" "Get filtered products"

# Test 3: Register new user
register_data='{
    "name": "Test User",
    "email": "test'$(date +%s)'@example.com",
    "password": "TestPass123!",
    "role": "client"
}'
test_endpoint "POST" "/auth/register" "$register_data" "201" "Register new user"

# Test 4: Login
login_data='{
    "email": "john@example.com",
    "password": "password123"
}'
response=$(curl -s -X POST "$API_URL/auth/login" \
    -H "Content-Type: application/json" \
    -d "$login_data")
TOKEN=$(echo "$response" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)

if [ ! -z "$TOKEN" ]; then
    echo "Testing: Login and get token"
    echo -e "  Status: ${GREEN}✓ Token received${NC}"
    TEST_RESULTS+=("✓ Login and get token")
else
    echo "Testing: Login and get token"
    echo -e "  Status: ${RED}✗ Failed to get token${NC}"
    TEST_RESULTS+=("✗ Login and get token")
fi
echo ""

# Test 5: Get authenticated user (requires token)
echo "Testing: Get authenticated user"
response=$(curl -s -w "\n%{http_code}" -X GET "$API_URL/auth/me" \
    -H "Authorization: Bearer $TOKEN")
http_code=$(echo "$response" | tail -n1)

if [ "$http_code" = "200" ]; then
    echo -e "  Status: ${GREEN}✓ $http_code${NC}"
    TEST_RESULTS+=("✓ Get authenticated user (with token)")
else
    echo -e "  Status: ${RED}✗ $http_code${NC}"
    TEST_RESULTS+=("✗ Get authenticated user")
fi
echo ""

# Test 6: Add to cart (requires token)
cart_data='{
    "productId": "test_product_id",
    "quantity": 1
}'
echo "Testing: Add to cart (with token)"
response=$(curl -s -w "\n%{http_code}" -X POST "$API_URL/cart/add" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "$cart_data")
http_code=$(echo "$response" | tail -n1)

if [ "$http_code" = "200" ] || [ "$http_code" = "400" ]; then
    echo -e "  Status: ${GREEN}✓ $http_code (endpoint exists)${NC}"
    TEST_RESULTS+=("✓ Add to cart endpoint (with token)")
else
    echo -e "  Status: ${RED}✗ $http_code${NC}"
    TEST_RESULTS+=("✗ Add to cart endpoint")
fi
echo ""

# Test 7: Get user cart
echo "Testing: Get user cart (with token)"
response=$(curl -s -w "\n%{http_code}" -X GET "$API_URL/cart" \
    -H "Authorization: Bearer $TOKEN")
http_code=$(echo "$response" | tail -n1)

if [ "$http_code" = "200" ] || [ "$http_code" = "400" ]; then
    echo -e "  Status: ${GREEN}✓ $http_code (endpoint exists)${NC}"
    TEST_RESULTS+=("✓ Get cart endpoint (with token)")
else
    echo -e "  Status: ${RED}✗ $http_code${NC}"
    TEST_RESULTS+=("✗ Get cart endpoint")
fi
echo ""

# Test 8: Create order
order_data='{
    "shippingAddress": {
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001"
    },
    "billingAddress": {
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001"
    },
    "paymentMethod": "credit-card"
}'
echo "Testing: Create order (with token)"
response=$(curl -s -w "\n%{http_code}" -X POST "$API_URL/orders" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "$order_data")
http_code=$(echo "$response" | tail -n1)

if [ "$http_code" = "201" ] || [ "$http_code" = "400" ]; then
    echo -e "  Status: ${GREEN}✓ $http_code (endpoint exists)${NC}"
    TEST_RESULTS+=("✓ Create order endpoint (with token)")
else
    echo -e "  Status: ${RED}✗ $http_code${NC}"
    TEST_RESULTS+=("✗ Create order endpoint")
fi
echo ""

# Summary
echo "========================================"
echo "Test Summary"
echo "========================================"
for result in "${TEST_RESULTS[@]}"; do
    echo "$result"
done
echo ""
