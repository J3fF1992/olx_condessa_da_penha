# 🔍 Análise do Problema ao Criar Produto no OLXique

## 🐛 Problema Identificado

Ao tentar criar um produto no OLXique, ocorre erro 401 Unauthorized ou outros erros.

---

## 📋 Análise do Código

### Frontend (`CreateAdPage.jsx`)

**Linha 112:** Requisição POST
```javascript
const response = await fetch(ENDPOINTS.ITEMS, {
  method: 'POST',
  headers: {
    'Authorization': authHeader,  // ✅ Token sendo enviado
  },
  body: formDataToSend,  // FormData com imagens e dados
});
```

**Problema potencial:**
- ❌ Não está definindo `Content-Type` (correto para FormData, mas pode causar problemas)
- ✅ Token está sendo enviado via `Authorization: Bearer <token>`

### Backend (`items.py`)

**Linha 34-40:** Endpoint de criação
```python
@router.post("/", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
async def create_item_route(
    payload: Annotated[ItemCreate, Depends(ItemCreate.as_form)],
    images: List[UploadFile] = File(...),
    current_user: User = Depends(get_current_user_from_token),  # ✅ Requer autenticação
    db: AsyncSession = Depends(get_db),
):
```

**Rota registrada:**
- Prefixo: `/olxique` (linha 142 do `main.py`)
- Endpoint: `/items`
- **URL completa:** `POST /olxique/items`

---

## 🔧 Possíveis Causas

### 1. ❌ Token não está sendo enviado corretamente

**Verificar:**
- Se `AuthService.getAuthorizationHeader()` retorna o token corretamente
- Se o token está no formato `Bearer <token>`
- Se o token não expirou

### 2. ❌ Endpoint incorreto

**Frontend está usando:**
```javascript
ENDPOINTS.ITEMS = `${API_URLS.OLXIQUE}/olxique/items`
// Resultado: http://localhost:3003/olxique/items ✅ CORRETO
```

### 3. ❌ FormData não está sendo processado corretamente

**Problema:** Quando se envia FormData, o browser define automaticamente o `Content-Type` com `boundary`. Se o frontend definir manualmente, pode causar problemas.

**Solução:** Não definir `Content-Type` manualmente ao enviar FormData.

### 4. ❌ Validação do schema Pydantic

O backend espera:
- `title`: string (3-50 caracteres)
- `description`: string (10-500 caracteres)
- `price`: float (> 0)
- `category`: Enum `Categoria`
- `condition`: Enum `CondicaoItem`
- `contact_whatsapp`: string opcional
- `contact_internal`: bool (default: True)
- `images`: List[UploadFile] (obrigatório, pelo menos 1)

---

## ✅ Correções Necessárias

### 1. Corrigir envio do FormData no frontend

**Antes:**
```javascript
const response = await fetch(ENDPOINTS.ITEMS, {
  method: 'POST',
  headers: {
    'Authorization': authHeader,
    // ❌ Não definir Content-Type para FormData
  },
  body: formDataToSend,
});
```

**Depois:**
```javascript
const response = await fetch(ENDPOINTS.ITEMS, {
  method: 'POST',
  headers: {
    'Authorization': authHeader,
    // ✅ Não definir Content-Type - browser faz automaticamente
  },
  body: formDataToSend,
});
```

### 2. Adicionar logs para debug

**Frontend:**
```javascript
console.log('🔧 Criando produto:', {
  endpoint: ENDPOINTS.ITEMS,
  hasToken: !!authHeader,
  formDataKeys: Array.from(formDataToSend.keys()),
});
```

**Backend:**
```python
logger.info(f"📝 Criando item: title={payload.title}, category={payload.category}, user={current_user.email}")
```

### 3. Verificar validação de categoria

O frontend pode estar enviando uma categoria que não existe no Enum.

**Categorias válidas:**
- `imoveis`, `autos`, `autopecas`, `celulares-telefonia`, etc.

**Verificar se o frontend está enviando o valor correto do Enum.**

---

## 🧪 Como Testar

### 1. Verificar token

```javascript
// No console do navegador
const token = localStorage.getItem('access_token');
console.log('Token:', token ? 'Existe' : 'Não existe');
```

### 2. Testar endpoint manualmente

```bash
# Obter token primeiro
TOKEN=$(curl -X POST http://localhost:3003/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=fantasma@condominio.com&password=Xtz081992@" \
  | jq -r '.access_token')

# Criar produto
curl -X POST http://localhost:3003/olxique/items \
  -H "Authorization: Bearer $TOKEN" \
  -F "title=Produto Teste" \
  -F "description=Descrição do produto teste com mais de 10 caracteres" \
  -F "price=100.50" \
  -F "category=moveis" \
  -F "condition=novo" \
  -F "contact_internal=true" \
  -F "images=@/caminho/para/imagem.jpg"
```

### 3. Verificar logs do backend

Os logs devem mostrar:
- ✅ Token validado
- ✅ Usuário autenticado
- ✅ Dados recebidos
- ✅ Item criado

---

## 🔍 Checklist de Diagnóstico

- [ ] Token existe no localStorage?
- [ ] Token não expirou?
- [ ] Endpoint correto (`/olxique/items`)?
- [ ] FormData contém todos os campos?
- [ ] Categoria é válida (Enum)?
- [ ] Condição é válida (Enum)?
- [ ] Imagens são válidas (JPG/PNG, < 5MB)?
- [ ] Backend está recebendo a requisição?
- [ ] Erro específico no console do navegador?

---

## 📝 Próximos Passos

1. ✅ Adicionar logs detalhados
2. ✅ Verificar validação de categoria/condição
3. ✅ Testar endpoint manualmente
4. ✅ Corrigir envio do FormData se necessário
5. ✅ Adicionar tratamento de erros mais específico

---

**Última atualização:** Janeiro 2025
