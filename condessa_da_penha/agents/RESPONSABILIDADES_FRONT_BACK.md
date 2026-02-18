# 📋 Responsabilidades Front-End vs Back-End

## 🎯 Princípio Geral

**Front-End (React)**: Responsável apenas por **apresentação, interação do usuário e consumo de APIs**
**Back-End (FastAPI)**: Responsável por **lógica de negócio, validação, processamento de dados e persistência**

---

## ✅ RESPONSABILIDADES DO BACK-END

### 1. **API e Endpoints**
- ✅ Definir todos os endpoints da API
- ✅ Estruturar rotas com prefixos corretos (`/olxique`, `/wefood`, `/auth`)
- ✅ Implementar filtros, paginação e ordenação
- ✅ Retornar dados no formato correto (schemas Pydantic)
- ✅ Validação de dados de entrada
- ✅ Tratamento de erros HTTP apropriados

### 2. **Lógica de Negócio**
- ✅ Regras de negócio (ex: apenas itens ativos aparecem na listagem)
- ✅ Validações complexas (ex: máximo de imagens, tamanho de arquivo)
- ✅ Processamento de dados (ex: upload de imagens, geração de paths)
- ✅ Cálculos e transformações de dados
- ✅ Filtros e buscas no banco de dados

### 3. **Segurança e Autenticação**
- ✅ Geração e validação de tokens JWT
- ✅ Verificação de permissões
- ✅ Proteção de rotas
- ✅ Validação de ownership (dono do recurso)

### 4. **Persistência de Dados**
- ✅ Operações CRUD no banco de dados
- ✅ Queries otimizadas
- ✅ Transações e integridade de dados
- ✅ Migrações de banco

### 5. **Formatação de Resposta**
- ✅ Normalização de dados para o formato esperado
- ✅ Inclusão de campos calculados (ex: `is_favorited`, `is_owner`)
- ✅ Formatação de datas, preços, etc.
- ✅ Estruturação consistente de respostas

---

## ✅ RESPONSABILIDADES DO FRONT-END

### 1. **Apresentação e UI**
- ✅ Renderização de componentes visuais
- ✅ Layout e design responsivo
- ✅ Animações e transições
- ✅ Feedback visual (loading, erros, sucessos)

### 2. **Interação do Usuário**
- ✅ Captura de inputs do usuário
- ✅ Validação básica de formulários (UX)
- ✅ Navegação entre páginas
- ✅ Gerenciamento de estado da UI

### 3. **Consumo de APIs**
- ✅ Fazer requisições HTTP para o backend
- ✅ Enviar dados no formato esperado pelo backend
- ✅ Receber e exibir dados retornados
- ✅ Tratamento de erros de rede/API

### 4. **Gerenciamento de Estado Local**
- ✅ Estado da UI (modais, dropdowns, etc.)
- ✅ Cache local (localStorage para tokens)
- ✅ Estado de formulários
- ✅ Estado de componentes (loading, errors)

### 5. **Otimizações de UX**
- ✅ Debounce em buscas
- ✅ Loading states
- ✅ Skeleton screens
- ✅ Paginação visual
- ✅ Filtros visuais (que enviam para o backend)

---

## ❌ O QUE O FRONT-END NÃO DEVE FAZER

### 1. **Lógica de Negócio**
- ❌ Validar regras de negócio complexas
- ❌ Fazer cálculos que deveriam ser do backend
- ❌ Filtrar dados que já vêm filtrados do backend
- ❌ Normalizar dados que já vêm normalizados

### 2. **Processamento de Dados**
- ❌ Transformar dados além do necessário para exibição
- ❌ Fazer queries/filtros complexos localmente
- ❌ Processar uploads (apenas enviar para o backend)

### 3. **Segurança**
- ❌ Validar permissões (backend faz isso)
- ❌ Decidir o que mostrar baseado em regras de negócio
- ❌ Armazenar dados sensíveis

---

## 🔧 CORREÇÕES NECESSÁRIAS

### 1. **Endpoints Incorretos**

**Problema Atual:**
- Front usa: `/items`
- Backend espera: `/olxique/items`

**Correção:**
```javascript
// ❌ ERRADO
ITEMS: `${API_URLS.OLXIQUE}/items`

// ✅ CORRETO
ITEMS: `${API_URLS.OLXIQUE}/olxique/items`
```

### 2. **Normalização Desnecessária**

**Problema:**
- Front está normalizando dados que já vêm normalizados do backend

**Correção:**
- Remover função `normalizeItem()` ou simplificá-la
- Usar dados diretamente do backend

### 3. **Filtros Locais**

**Problema:**
- Front está filtrando dados localmente
- Backend já tem filtros implementados

**Correção:**
- Enviar filtros como query params para o backend
- Remover filtros locais desnecessários

### 4. **Validação Duplicada**

**Problema:**
- Front valida dados que o backend já valida

**Correção:**
- Manter apenas validação básica de UX no front
- Confiar na validação do backend

---

## 📊 ESTRUTURA DE ENDPOINTS CORRETA

### Backend (FastAPI)
```
/auth/login              → Autenticação
/auth/register           → Registro
/olxique/items           → Lista de anúncios (com filtros)
/olxique/items/{id}     → Detalhes do anúncio
/olxique/items/my/items → Meus anúncios
/wefood/restaurants      → Lista de restaurantes
```

### Frontend (React)
```javascript
// Usar endpoints corretos
ENDPOINTS.ITEMS = `${API_URLS.OLXIQUE}/olxique/items`
ENDPOINTS.ITEM_DETAIL = (id) => `${API_URLS.OLXIQUE}/olxique/items/${id}`
```

---

## 🎯 CHECKLIST DE ALINHAMENTO

### Backend
- [ ] Todos os endpoints têm prefixos corretos
- [ ] Filtros, paginação e ordenação implementados
- [ ] Dados retornados no formato correto (ItemResponse)
- [ ] Validações de entrada implementadas
- [ ] Erros HTTP apropriados

### Frontend
- [ ] Usa endpoints corretos com prefixos
- [ ] Não faz normalização desnecessária
- [ ] Envia filtros como query params
- [ ] Confia nas validações do backend
- [ ] Foca apenas em apresentação e UX

---

## 📝 NOTAS IMPORTANTES

1. **O backend é a fonte da verdade** - sempre confiar nas respostas do backend
2. **Front-end é "burro"** - apenas exibe o que recebe
3. **Validação no front é apenas UX** - backend sempre valida de verdade
4. **Filtros devem ser do backend** - front apenas envia parâmetros
5. **Normalização deve ser do backend** - front recebe dados prontos
