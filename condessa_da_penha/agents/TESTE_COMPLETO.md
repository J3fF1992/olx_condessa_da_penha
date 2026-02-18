# 🧪 TESTE COMPLETO DO PROJETO

## Guia de Validação de Todas as Funcionalidades

---

## ⚠️ PRÉ-REQUISITOS

Antes de testar, certifique-se:

1. ✅ PostgreSQL rodando
2. ✅ Banco criado e migrations executadas
3. ✅ Backend rodando (porta 3003)
4. ✅ Frontend rodando (porta 5173)

**Como verificar:**
```bash
# Backend deve estar rodando
curl http://localhost:3003/health
# Deve retornar: {"status":"healthy","version":"5.0.0"}

# Frontend deve estar acessível
# Abrir: http://localhost:5173
```

---

## 🧪 TESTES AUTOMATIZADOS

### Script de Teste de Endpoints
```bash
cd backend/security
bash test_endpoints.sh
```

Deve testar todos os endpoints e mostrar status.

---

## ✅ TESTE MANUAL - PASSO A PASSO

### 🔐 TESTE 1: Autenticação

**1.1. Login**
- Acessar: `http://localhost:5173/login`
- Email: `admin@condessa.com`
- Senha: `admin123`
- ✅ Deve redirecionar para home autenticado
- ✅ Deve mostrar nome do usuário no header

**1.2. Verificar Token**
- Abrir DevTools (F12) → Application → Local Storage
- ✅ Deve ter `token` salvo
- ✅ Deve ter `isLoggedIn` = true

---

### 🛒 TESTE 2: OLXique (Marketplace)

**2.1. Listar Produtos**
- Ir para: `http://localhost:5173/OLXique`
- ✅ Página carrega sem erros
- ✅ Produtos são exibidos (se houver)
- ✅ Busca funciona
- ✅ Filtros aparecem

**2.2. Criar Anúncio**
- Clicar em "Anunciar" ou ir para `/OLXique/novo`
- ✅ Página carrega
- ✅ Arrastar e soltar foto funciona
- ✅ Adicionar 2-3 fotos
- ✅ Preencher formulário:
  - Título: "Notebook Dell Inspiron"
  - Categoria: "Informática"
  - Condição: "Seminovo"
  - Preço: 2500
  - Descrição: "Notebook em ótimo estado..."
- ✅ Clicar "Publicar Anúncio"
- ✅ Deve mostrar "Anúncio publicado!"
- ✅ Deve redirecionar para página de detalhes

**2.3. Ver Detalhes do Produto**
- ✅ Galeria de fotos aparece
- ✅ Clicar em foto abre lightbox
- ✅ Navegar entre fotos (← →)
- ✅ Fechar lightbox (ESC ou X)
- ✅ Informações do vendedor aparecem
- ✅ Preço está correto
- ✅ Descrição está completa

**2.4. Favoritar Produto**
- ✅ Clicar no ícone de coração
- ✅ Coração fica vermelho (favoritado)
- ✅ Clicar novamente remove favorito

**2.5. Meus Anúncios**
- Ir para `/OLXique/meus-anuncios`
- ✅ Lista seus anúncios
- ✅ Botão "Pausar" funciona
- ✅ Botão "Ver" abre detalhes
- ✅ Botão "Deletar" pede confirmação

**2.6. Favoritos**
- Ir para `/OLXique/favoritos`
- ✅ Lista produtos favoritados
- ✅ Clicar em produto abre detalhes
- ✅ Remover favorito funciona

---

### 🍔 TESTE 3: WeFood (Delivery)

**3.1. Listar Restaurantes**
- Ir para: `http://localhost:5173/WeFood`
- ✅ Página carrega
- ✅ 6 restaurantes aparecem
- ✅ Categorias aparecem no topo
- ✅ Busca funciona

**3.2. Filtrar por Categoria**
- ✅ Clicar em "🍔 Hambúrguer"
- ✅ Apenas restaurantes de hambúrguer aparecem
- ✅ Clicar em "🍕 Pizza"
- ✅ Apenas pizzarias aparecem

**3.3. Buscar Restaurante**
- ✅ Digitar "Burger" na busca
- ✅ Filtra restaurantes
- ✅ Resultados atualizados

**3.4. Ver Cardápio**
- ✅ Clicar em "Burger King Express"
- ✅ Redireciona para `/WeFood/restaurant/1`
- ✅ Banner do restaurante aparece
- ✅ Informações (rating, tempo, taxa)
- ✅ Cardápio organizado por seções
- ✅ Produtos com fotos e preços

**3.5. Adicionar ao Carrinho**
- ✅ Clicar no "+" em um produto
- ✅ Modal abre
- ✅ Ajustar quantidade
- ✅ Adicionar observação
- ✅ Clicar "Adicionar"
- ✅ Badge do carrinho atualiza

**3.6. Ver Carrinho**
- ✅ Clicar no ícone do carrinho
- ✅ Sidebar abre
- ✅ Itens aparecem
- ✅ Subtotal calculado
- ✅ Taxa de entrega mostrada
- ✅ Total correto

**3.7. Gerenciar Carrinho**
- ✅ Aumentar quantidade (+)
- ✅ Diminuir quantidade (-)
- ✅ Remover item (lixeira)
- ✅ Valores recalculam automaticamente

---

### 💬 TESTE 4: Responsividade

**4.1. Desktop (1920px)**
- ✅ Layout em grid
- ✅ Sidebar visível
- ✅ Espaçamento adequado

**4.2. Tablet (768px)**
- Redimensionar navegador para ~768px
- ✅ Grid adapta (2 colunas)
- ✅ Elementos respondem
- ✅ Navegação funciona

**4.3. Mobile (375px)**
- Redimensionar para ~375px
- ✅ Grid vira 1 coluna
- ✅ Menu hamburguer aparece
- ✅ Cards em pilha
- ✅ Botões acessíveis
- ✅ Formulários usáveis

---

### 🔍 TESTE 5: Console e Network

**5.1. Console (F12)**
- ✅ Sem erros vermelhos
- ✅ Sem warnings críticos
- ✅ Logs informativos apenas

**5.2. Network Tab**
- ✅ Requisições 200 OK
- ✅ Tempo de resposta < 500ms
- ✅ Headers corretos
- ✅ CORS funcionando

---

## 📊 CHECKLIST DE VALIDAÇÃO COMPLETA

### Backend
- [ ] Health check retorna 200
- [ ] Endpoint `/` retorna módulos
- [ ] Swagger acessível em `/docs`
- [ ] OLXique endpoints funcionam
- [ ] WeFood endpoints funcionam
- [ ] Upload de arquivo funciona
- [ ] Autenticação funciona
- [ ] Favoritos funcionam
- [ ] Carrinho calcula corretamente

### Frontend
- [ ] Página inicial carrega
- [ ] Login funciona
- [ ] OLXique carrega
- [ ] Criar anúncio funciona
- [ ] Upload de fotos funciona
- [ ] Detalhes do produto carrega
- [ ] Galeria funciona
- [ ] Favoritos funcionam
- [ ] WeFood lista restaurantes
- [ ] Cardápio carrega
- [ ] Adicionar ao carrinho funciona
- [ ] Carrinho abre e fecha
- [ ] Cálculos estão corretos
- [ ] Responsivo em mobile

### UX
- [ ] Animações suaves
- [ ] Loading states aparecem
- [ ] Erros são tratados
- [ ] Mensagens claras
- [ ] Feedback visual em ações
- [ ] Navegação intuitiva

---

## 🐛 ERROS ESPERADOS (Normal)

### ❌ Erro 401 (Unauthorized)
**Causa:** Token expirado ou não autenticado  
**Solução:** Fazer login novamente

### ❌ Erro 404 (Not Found)
**Causa:** Produto/restaurante não existe  
**Solução:** Usar IDs válidos

### ❌ Lista vazia
**Causa:** Banco sem dados ainda  
**Solução:** Criar alguns anúncios de teste

---

## ✅ TESTES DE INTEGRAÇÃO

### Fluxo Completo 1: Vender Produto
1. Login
2. Ir para OLXique
3. Criar anúncio
4. Upload 3 fotos
5. Preencher dados
6. Publicar
7. Ver na listagem
8. Ver detalhes
9. Verificar views incrementou

### Fluxo Completo 2: Comprar Comida
1. Login
2. Ir para WeFood
3. Buscar "Pizza"
4. Clicar em restaurante
5. Ver cardápio
6. Adicionar 2 itens
7. Abrir carrinho
8. Verificar total
9. Ajustar quantidade
10. Verificar recalculou

### Fluxo Completo 3: Favoritos
1. Login
2. Navegar produtos
3. Favoritar 3 produtos
4. Ir para "Favoritos"
5. Ver lista de 3 itens
6. Remover 1
7. Lista atualiza para 2

---

## 📈 MÉTRICAS DE SUCESSO

Se passar em todos os testes:

✅ **Backend:** 100% funcional  
✅ **Frontend:** 100% funcional  
✅ **Integração:** 100% OK  
✅ **Responsividade:** 100% OK  
✅ **UX:** Polida e profissional  

---

## 🎯 RESULTADO ESPERADO

Todos os testes devem passar sem erros críticos.

Pequenos avisos no console são normais (ex: warnings de dev).

Erros 401 são esperados em rotas protegidas sem token.

---

## 📞 SE ALGO FALHAR

1. Verificar logs do backend no terminal
2. Verificar console do navegador (F12)
3. Verificar Network tab
4. Consultar `VALIDACAO_PROJETO.md`
5. Ver seção TROUBLESHOOTING

---

## 🎊 VALIDAÇÃO APROVADA?

Se todos os testes passaram:

🎉 **PROJETO VALIDADO E PRONTO PARA PRODUÇÃO!**

Próximos passos:
- Deploy em servidor
- Configurar domínio
- SSL/HTTPS
- Monitoramento

---

**Script criado:** 24/10/2025  
**Versão:** 1.0

