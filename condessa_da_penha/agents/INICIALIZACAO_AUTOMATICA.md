# 🚀 Inicialização Automática - Condessa da Penha Backend

## ✅ O Que É Feito Automaticamente

Quando o serviço inicia, ele **automaticamente**:

1. ✅ **Cria todos os enums** necessários no PostgreSQL
2. ✅ **Cria todas as tabelas** do banco de dados
3. ✅ **Cria o usuário admin inicial** (se não existir)
4. ✅ **Lista todas as tabelas** criadas para verificação
5. ✅ **Registra logs** detalhados de cada etapa

---

## 📋 Processo de Inicialização

### 1. Criação de Enums

Antes de criar as tabelas, o sistema cria os enums necessários:

- `item_condition` - Condições de produtos (novo, seminovo, usado, etc)

**Código:** `app/database/init_enums.py`

### 2. Criação de Tabelas

O sistema cria automaticamente todas as tabelas baseadas nos modelos SQLAlchemy:

**Tabelas do OLXique:**
- `moradores` - Usuários do sistema
- `items` - Anúncios de produtos
- `olxique_images` - Imagens dos produtos
- `olxique_favorites` - Favoritos dos usuários

**Tabelas de outros módulos (se disponíveis):**
- WeFood (restaurantes, pedidos, etc)
- Xuittwer (posts, comentários, etc)
- ReclameAli (reclamações, etc)
- Informe (comunicados, etc)

**Código:** `main.py` - função `lifespan()`

### 3. Criação do Admin Inicial

O sistema cria automaticamente um usuário admin com:

- **Email:** `fantasma@condominio.com`
- **Senha:** `Xtz081992@`
- **Nome:** Fantasma Admin
- **Tipo:** síndico
- **Admin:** Sim
- **Ativo:** Sim

**Código:** `app/services/crud.py` - função `create_initial_admin()`

---

## 🔍 Logs de Inicialização

Quando o servidor inicia, você verá logs como:

```
🚀 Iniciando a aplicação Condessa da Penha...
📊 Criando enums do banco de dados...
✅ Enums criados/verificados com sucesso!
📊 Criando tabelas do banco de dados...
✅ Tabelas criadas/verificadas com sucesso!
📋 Tabelas disponíveis (4): items, moradores, olxique_favorites, olxique_images
👤 Criando/verificando usuário admin inicial...
✅ Admin criado/verificado: fantasma@condominio.com
🎉 Aplicação iniciada com sucesso!
```

---

## 🛠️ Como Funciona

### Lifespan Context Manager

O FastAPI usa um `lifespan` context manager que executa código na inicialização:

```python
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Código executado na inicialização
    await create_enums()
    await conn.run_sync(Base.metadata.create_all)
    await create_initial_admin(db)
    yield  # Aplicação roda aqui
    # Código executado no desligamento
```

### Importação de Modelos

Todos os modelos são importados através de:

```python
import app.database  # Importa todos os modelos
```

Isso garante que `Base.metadata` contenha todas as tabelas antes de `create_all()`.

---

## 🔧 Verificação Manual

### Verificar Tabelas Criadas

```bash
# Conectar ao PostgreSQL
psql -U usuario -d nome_banco

# Listar tabelas
\dt

# Ver estrutura de uma tabela
\d moradores
\d items
```

### Verificar Admin Criado

```bash
# Conectar ao PostgreSQL
psql -U usuario -d nome_banco

# Verificar admin
SELECT email, nome_completo, is_admin, is_active 
FROM moradores 
WHERE email = 'fantasma@condominio.com';
```

### Verificar Enums

```bash
# Conectar ao PostgreSQL
psql -U usuario -d nome_banco

# Listar enums
\dT+

# Ver valores de um enum
SELECT enumlabel FROM pg_enum 
WHERE enumtypid = 'item_condition'::regtype;
```

---

## 🐛 Solução de Problemas

### Erro: "type 'item_condition' does not exist"

**Causa:** O enum não foi criado antes das tabelas.

**Solução:** O sistema agora cria os enums automaticamente. Se ainda ocorrer:

```sql
-- Criar manualmente
CREATE TYPE item_condition AS ENUM (
    'novo',
    'seminovo',
    'usado',
    'recondicionado',
    'avariado'
);
```

### Erro: "table already exists"

**Causa:** Tabelas já existem no banco.

**Solução:** Isso é normal! O `create_all()` não recria tabelas existentes. É seguro executar múltiplas vezes.

### Erro: "duplicate key value violates unique constraint"

**Causa:** Admin já existe.

**Solução:** Isso é normal! O sistema verifica se o admin existe antes de criar. Não é um erro.

### Admin não foi criado

**Verificar:**
1. Logs do servidor
2. Conexão com banco de dados
3. Permissões do usuário do banco

**Criar manualmente:**
```sql
INSERT INTO moradores (
    email, 
    hashed_password, 
    nome_completo, 
    bloco, 
    apartamento, 
    telefone, 
    tipo_usuario, 
    is_admin, 
    is_active
) VALUES (
    'fantasma@condominio.com',
    '$2b$12$...',  -- Hash da senha (gerar com Python)
    'Fantasma Admin',
    '1',
    '01',
    '999999999',
    'síndico',
    true,
    true
);
```

---

## 📝 Personalização

### Alterar Credenciais do Admin

Edite `app/services/crud.py`:

```python
admin_email = "seu-email@exemplo.com"
admin_password = "sua-senha-segura"
```

### Adicionar Mais Enums

Edite `app/database/init_enums.py`:

```python
await conn.execute(text("""
    DO $$ BEGIN
        CREATE TYPE meu_enum AS ENUM ('valor1', 'valor2');
    EXCEPTION
        WHEN duplicate_object THEN null;
    END $$;
"""))
```

### Desabilitar Criação Automática

Comente as linhas no `lifespan()`:

```python
# await create_enums()  # Desabilitado
# await conn.run_sync(Base.metadata.create_all)  # Desabilitado
```

---

## ✅ Checklist de Verificação

Após iniciar o servidor, verifique:

- [ ] Logs mostram "Tabelas criadas/verificadas com sucesso"
- [ ] Logs mostram lista de tabelas criadas
- [ ] Logs mostram "Admin criado/verificado"
- [ ] Tabelas existem no banco de dados
- [ ] Admin existe e está ativo
- [ ] É possível fazer login com o admin

---

## 🎯 Resumo

✅ **Tudo é automático!**  
✅ **Não precisa executar migrações manualmente**  
✅ **Admin é criado automaticamente**  
✅ **Logs detalhados para debug**  
✅ **Seguro executar múltiplas vezes**  

Basta iniciar o servidor e tudo será configurado automaticamente! 🚀

---

**Última atualização:** Janeiro 2025  
**Versão:** 1.0.0
