#!/bin/bash
# Script para configurar o banco de dados do projeto Condessa da Penha

echo "🗄️  Configurando Banco de Dados - Condessa da Penha"
echo "=================================================="
echo ""

# Configurações
DB_NAME="condessa_da_penha"
DB_USER="postgres"
MIGRATIONS_DIR="./migrations"

# Cores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar se PostgreSQL está rodando
echo "📊 Verificando PostgreSQL..."
if ! pg_isready -q; then
    echo -e "${RED}❌ PostgreSQL não está rodando!${NC}"
    echo "Iniciando PostgreSQL..."
    sudo service postgresql start
    sleep 2
fi

if pg_isready -q; then
    echo -e "${GREEN}✅ PostgreSQL está rodando${NC}"
else
    echo -e "${RED}❌ Erro ao iniciar PostgreSQL${NC}"
    exit 1
fi

# Verificar se banco existe
echo ""
echo "🔍 Verificando banco de dados..."
if psql -U $DB_USER -lqt | cut -d \| -f 1 | grep -qw $DB_NAME; then
    echo -e "${YELLOW}⚠️  Banco '$DB_NAME' já existe${NC}"
    read -p "Deseja recriar o banco? (s/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Ss]$ ]]; then
        echo "🗑️  Removendo banco antigo..."
        dropdb -U $DB_USER $DB_NAME
        echo "🆕 Criando novo banco..."
        createdb -U $DB_USER $DB_NAME
    fi
else
    echo "🆕 Criando banco '$DB_NAME'..."
    createdb -U $DB_USER $DB_NAME
fi

# Executar migrations
echo ""
echo "📝 Executando migrations..."
migration_count=0

for migration in $MIGRATIONS_DIR/*.sql; do
    if [ -f "$migration" ]; then
        filename=$(basename "$migration")
        echo "   ▶️  Executando: $filename"
        
        if psql -U $DB_USER -d $DB_NAME -f "$migration" > /dev/null 2>&1; then
            echo -e "   ${GREEN}✅ $filename${NC}"
            ((migration_count++))
        else
            echo -e "   ${RED}❌ Erro em $filename${NC}"
            echo "   Continuando..."
        fi
    fi
done

echo ""
echo -e "${GREEN}✅ $migration_count migrations executadas com sucesso!${NC}"

# Verificar tabelas criadas
echo ""
echo "📋 Verificando tabelas criadas..."
TABLE_COUNT=$(psql -U $DB_USER -d $DB_NAME -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';")
echo -e "${GREEN}✅ $TABLE_COUNT tabelas encontradas no banco${NC}"

# Listar tabelas
echo ""
echo "📊 Tabelas criadas:"
psql -U $DB_USER -d $DB_NAME -c "\dt" | grep public | awk '{print "   - " $3}'

echo ""
echo -e "${GREEN}🎉 Banco de dados configurado com sucesso!${NC}"
echo ""
echo "Próximos passos:"
echo "1. Configure o arquivo .env"
echo "2. Rode o backend: python3 -m uvicorn main:app --reload --port 3003"
echo "3. Rode o frontend: cd ../../front/app && npm run dev"
echo ""

