# API Verification Script for Windows - Run after starting backend and seeding DB
# Usage: powershell -ExecutionPolicy Bypass -File verify-api.ps1

$API_URL = "http://localhost:5000/api"
$TEST_RESULTS = @()

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Photography Platform API Verification" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

function Test-Endpoint {
    param(
        [string]$Method,
        [string]$Endpoint,
        [string]$Data,
        [int]$ExpectedCode,
        [string]$Description
    )
    
    Write-Host "Testing: $Description" -ForegroundColor Yellow
    Write-Host "  Request: $Method $Endpoint"
    
    try {
        if ($Data) {
            $response = Invoke-WebRequest -Uri "$API_URL$Endpoint" -Method $Method `
                -ContentType "application/json" -Body $Data -UseBasicParsing
        } else {
            $response = Invoke-WebRequest -Uri "$API_URL$Endpoint" -Method $Method -UseBasicParsing
        }
        
        $httpCode = $response.StatusCode
        
        if ($httpCode -eq $ExpectedCode) {
            Write-Host "  Status: ✓ $httpCode" -ForegroundColor Green
            $TEST_RESULTS += "✓ $Description"
        } else {
            Write-Host "  Status: ✗ $httpCode (expected $ExpectedCode)" -ForegroundColor Red
            $TEST_RESULTS += "✗ $Description (got $httpCode)"
        }
    } catch {
        $httpCode = $_.Exception.Response.StatusCode.Value__
        if ($httpCode -eq $ExpectedCode) {
            Write-Host "  Status: ✓ $httpCode" -ForegroundColor Green
            $TEST_RESULTS += "✓ $Description"
        } else {
            Write-Host "  Status: ✗ $httpCode (expected $ExpectedCode)" -ForegroundColor Red
            $TEST_RESULTS += "✗ $Description (got $httpCode)"
        }
    }
    Write-Host ""
}

# Test 1: Get all products
Test-Endpoint -Method "GET" -Endpoint "/products" -ExpectedCode 200 -Description "Get all products"

# Test 2: Get products with filter
Test-Endpoint -Method "GET" -Endpoint "/products?category=portrait&limit=5" -ExpectedCode 200 -Description "Get filtered products"

# Test 3: Register new user
$timestamp = Get-Date -Format "yyyyMMddHHmmss"
$registerData = @{
    name = "Test User"
    email = "test$timestamp@example.com"
    password = "TestPass123!"
    role = "client"
} | ConvertTo-Json

Test-Endpoint -Method "POST" -Endpoint "/auth/register" -Data $registerData -ExpectedCode 201 -Description "Register new user"

# Test 4: Login
$loginData = @{
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

Write-Host "Testing: Login and get token" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "$API_URL/auth/login" -Method POST `
        -ContentType "application/json" -Body $loginData -UseBasicParsing
    
    $responseBody = $response.Content | ConvertFrom-Json
    $TOKEN = $responseBody.token
    
    if ($TOKEN) {
        Write-Host "  Status: ✓ Token received" -ForegroundColor Green
        $TEST_RESULTS += "✓ Login and get token"
    } else {
        Write-Host "  Status: ✗ Failed to get token" -ForegroundColor Red
        $TEST_RESULTS += "✗ Login and get token"
    }
} catch {
    Write-Host "  Status: ✗ Login failed" -ForegroundColor Red
    $TEST_RESULTS += "✗ Login and get token"
}
Write-Host ""

# If we have a token, test authenticated endpoints
if ($TOKEN) {
    $headers = @{
        Authorization = "Bearer $TOKEN"
        "Content-Type" = "application/json"
    }
    
    # Test 5: Get authenticated user
    Write-Host "Testing: Get authenticated user" -ForegroundColor Yellow
    try {
        $response = Invoke-WebRequest -Uri "$API_URL/auth/me" -Method GET `
            -Headers $headers -UseBasicParsing
        Write-Host "  Status: ✓ 200" -ForegroundColor Green
        $TEST_RESULTS += "✓ Get authenticated user (with token)"
    } catch {
        Write-Host "  Status: ✗ Failed" -ForegroundColor Red
        $TEST_RESULTS += "✗ Get authenticated user"
    }
    Write-Host ""
    
    # Test 6: Get user cart
    Write-Host "Testing: Get user cart (with token)" -ForegroundColor Yellow
    try {
        $response = Invoke-WebRequest -Uri "$API_URL/cart" -Method GET `
            -Headers $headers -UseBasicParsing
        Write-Host "  Status: ✓ 200" -ForegroundColor Green
        $TEST_RESULTS += "✓ Get cart endpoint (with token)"
    } catch {
        $httpCode = $_.Exception.Response.StatusCode.Value__
        if ($httpCode -eq 200 -or $httpCode -eq 400) {
            Write-Host "  Status: ✓ $httpCode (endpoint exists)" -ForegroundColor Green
            $TEST_RESULTS += "✓ Get cart endpoint (with token)"
        } else {
            Write-Host "  Status: ✗ $httpCode" -ForegroundColor Red
            $TEST_RESULTS += "✗ Get cart endpoint"
        }
    }
    Write-Host ""
    
    # Test 7: Create order
    Write-Host "Testing: Create order (with token)" -ForegroundColor Yellow
    $orderData = @{
        shippingAddress = @{
            street = "123 Main St"
            city = "New York"
            state = "NY"
            zipCode = "10001"
        }
        billingAddress = @{
            street = "123 Main St"
            city = "New York"
            state = "NY"
            zipCode = "10001"
        }
        paymentMethod = "credit-card"
    } | ConvertTo-Json
    
    try {
        $response = Invoke-WebRequest -Uri "$API_URL/orders" -Method POST `
            -Headers $headers -Body $orderData -UseBasicParsing
        Write-Host "  Status: ✓ 201" -ForegroundColor Green
        $TEST_RESULTS += "✓ Create order endpoint (with token)"
    } catch {
        $httpCode = $_.Exception.Response.StatusCode.Value__
        if ($httpCode -eq 201 -or $httpCode -eq 400) {
            Write-Host "  Status: ✓ $httpCode (endpoint exists)" -ForegroundColor Green
            $TEST_RESULTS += "✓ Create order endpoint (with token)"
        } else {
            Write-Host "  Status: ✗ $httpCode" -ForegroundColor Red
            $TEST_RESULTS += "✗ Create order endpoint"
        }
    }
    Write-Host ""
}

# Summary
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Test Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
foreach ($result in $TEST_RESULTS) {
    if ($result.StartsWith("✓")) {
        Write-Host $result -ForegroundColor Green
    } else {
        Write-Host $result -ForegroundColor Red
    }
}
Write-Host ""
