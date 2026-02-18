#!/bin/bash
# Script de Teste de Endpoints - Condessa da Penha

echo "🧪 TESTANDO ENDPOINTS DO PROJETO"
echo "=================================="
echo ""

BASE_URL="http://localhost:3003"

# Cores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Função para testar endpoint
test_endpoint() {
    local method=$1
    local endpoint=$2
    local description=$3
    
    echo -n "Testing $method $endpoint ... "
    
    response=$(curl -s -o /dev/null -w "%{http_code}" -X $method "$BASE_URL$endpoint")
    
    if [ $response -eq 200 ] || [ $response -eq 201 ]; then
        echo -e "${GREEN}✅ OK ($response)${NC}"
        return 0
    elif [ $response -eq 401 ]; then
        echo -e "${YELLOW}🔒 Auth Required ($response)${NC}"
        return 0
    else
        echo -e "${RED}❌ FAIL ($response)${NC}"
        return 1
    fi
}

# Health Check
echo "🏥 HEALTH CHECK"
echo "───────────────"
test_endpoint GET /health "Health check"
test_endpoint GET / "Root endpoint"
echo ""

# OLXique
echo "🛒 OLXIQUE ENDPOINTS"
echo "───────────────────"
test_endpoint GET /olxique/items "List items"
test_endpoint POST /olxique/items "Create item (requires auth)"
test_endpoint POST /olxique/items/1/favorite "Favorite item"
test_endpoint GET /olxique/items/my/items "My items"
test_endpoint GET /olxique/items/my/favorites "My favorites"
echo ""

# WeFood
echo "🍔 WEFOOD ENDPOINTS"
echo "──────────────────"
test_endpoint GET /wefood/restaurants "List restaurants"
test_endpoint GET /wefood/restaurants/1 "Restaurant details"
test_endpoint GET /wefood/restaurants/1/menu "Restaurant menu"
test_endpoint GET /wefood/restaurants/categories/all "Categories"
test_endpoint POST /wefood/orders "Create order (requires auth)"
test_endpoint GET /wefood/orders "My orders"
echo ""

# Estatísticas
echo "📊 RESUMO"
echo "─────────"
echo "Backend URL: $BASE_URL"
echo "Status: Testando..."
echo ""

# Teste com dados
echo "📝 TESTE COM DADOS"
echo "──────────────────"

# Listar restaurantes e mostrar
echo "Restaurantes disponíveis:"
curl -s "$BASE_URL/wefood/restaurants" | python3 -m json.tool | head -30

echo ""
echo "✅ Testes concluídos!"

