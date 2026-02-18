# 📋 Atividades - Implementação Google OAuth (Registro & Login)

**Data**: 17 de Fevereiro de 2026  
**Versão**: 1.0  
**Status**: 📋 Planejado

---

## 🎯 Visão Geral

Implementar autenticação via Google OAuth para facilitar o registro e login de usuários. Suporte a registro tradicional (email/senha) simultaneamente.

**Objetivo Final**:
- ✅ Registro via Google (OAuth2 flow)
- ✅ Registro tradicional (email + senha)
- ✅ Login via Google
- ✅ Login tradicional
- ✅ Dados de usuário completados após registro Google
- ✅ Integração seamless no frontend

---

## 📊 Mapa de Dependências

```
Frontend Setup
├── 1. Instalar Google OAuth (✅ Deve ser 1º)
├── 2. Configurar OAuth Provider (✅ Depende de 1)
├── 6. Variável de ambiente (✅ Paralelo com 1)
│
Backend Dependencies (⏳ Não é escopo dessas atividades)
├── POST /auth/register - tradicional
├── POST /auth/google/verify - OAuth
└── PUT /users/me - completar perfil
│
Frontend Implementation
├── 3. Formulário de registro (Paralelo)
├── 5. Serviço Google Auth (Paralelo com 3)
├── 4. Botão Google (Depende de 2, 5)
│
Integration
├── 7. Fluxo incompleto de perfil (Depende de 4)
├── 8. SignupPage atualizada (Depende de 3, 4, 7)
├── 9. Tratamento de erros (Paralelo com 8)
├── 10. LoginPage com Google (Depende de 2, 5)
├── 11. Indicador visual (Depende de 8, 10)
│
Testing
└── 12. Testes completos (Depende de todas)
```

---

## 📋 Lista de Atividades Detalhada

### ⭐ FASE 1: Setup (Semana 1)

#### 1️⃣ Instalar Dependência Google OAuth
**Prioridade**: 🔴 CRÍTICA  
**Esforço**: 5 min  
**Depende de**: Nada  

**Contexto**:
Biblioteca necessária para integrar Google OAuth no React. `@react-oauth/google` é a solução oficial recomendada.

**Checklist**:
- [ ] npm install @react-oauth/google
- [ ] Verificar instalação: `npm list @react-oauth/google`
- [ ] Adicionar ao .gitignore se necessário
- [ ] Confirmar compatibilidade com React 18.2.0

**Detalhes**:
```bash
# Instalar
npm install @react-oauth/google

# Verificar
npm list @react-oauth/google
# Deve mostrar: @react-oauth/google@0.12.0 (ou similar)
```

**Arquivo Afetado**:
- `package.json` - nova dependência

---

#### 2️⃣ Configurar Google OAuth Provider
**Prioridade**: 🔴 CRÍTICA  
**Esforço**: 15 min  
**Depende de**: 1️⃣, 6️⃣

**Contexto**:
GoogleOAuthProvider é um wrapper necessário para usar Google OAuth em toda a aplicação. Deve envolver a app principal.

**Checklist**:
- [ ] Obter GOOGLE_CLIENT_ID do Google Cloud Console
- [ ] Adicionar a variável no .env
- [ ] Importar GoogleOAuthProvider em main.jsx
- [ ] Envolver App com GoogleOAuthProvider
- [ ] Testar: verificar que nenhum erro de provider aparece

**Implementação**:

**File: `src/main.jsx`**
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import App from './App.jsx'
import './index.css'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>,
)
```

**File: `.env`**
```env
VITE_GOOGLE_CLIENT_ID=seu_client_id_aqui.apps.googleusercontent.com
```

**Arquivos Afetados**:
- `src/main.jsx` - wrap App
- `.env` - GOOGLE_CLIENT_ID
- `.env.example` - documento exemplo

---

#### 6️⃣ Adicionar Variável de Ambiente Google Client ID
**Prioridade**: 🔴 CRÍTICA  
**Esforço**: 10 min  
**Depende de**: Nada

**Contexto**:
VITE_GOOGLE_CLIENT_ID deve ser configurável via .env, não hardcoded.

**Checklist**:
- [ ] Criar .env.example com VITE_GOOGLE_CLIENT_ID placeholder
- [ ] Adicionar documentação no README sobre obtenção da chave
- [ ] Verificar que import.meta.env.VITE_GOOGLE_CLIENT_ID funciona

**Implementação**:

**File: `.env.example`**
```env
# Google OAuth
VITE_GOOGLE_CLIENT_ID=seu_client_id_aqui.apps.googleusercontent.com
VITE_API_BASE_URL=http://localhost:3033
```

**Documentação no README**:
```markdown
### Configurar Google OAuth

1. Ir para [Google Cloud Console](https://console.cloud.google.com)
2. Criar novo projeto: "Condessa da Penha"
3. Ativar API: "Google+ API"
4. Criar credencial OAuth 2.0 (tipo: Web application)
5. Authorized redirect URIs:
   - http://localhost:5173
   - http://127.0.0.1:5173
   - https://seu-dominio.com (produção)
6. Copiar "Client ID" 
7. Colar em .env: VITE_GOOGLE_CLIENT_ID=...
```

**Arquivos Afetados**:
- `.env` - VITE_GOOGLE_CLIENT_ID
- `.env.example` - documentação
- `README.md` - instruções

---

### ⭐ FASE 2: Backend Integration (Paralelo com Fase 1)

#### 5️⃣ Criar Serviço de Autenticação Google
**Prioridade**: 🟠 ALTA  
**Esforço**: 30 min  
**Depende de**: 1️⃣, 2️⃣

**Contexto**:
Centralizar lógica de autenticação Google em um serviço reutilizável.

**Checklist**:
- [ ] Criar `src/services/googleAuthService.js`
- [ ] Função `verifyGoogleToken(token)` que chama backend
- [ ] Integrar com apiClient existente
- [ ] Tratar erros (token inválido, email duplicado, etc)
- [ ] Documentar função

**Implementação**:

**File: `src/services/googleAuthService.js`**
```javascript
/**
 * Google Authentication Service
 * Centraliza lógica de autenticação via Google OAuth
 */

import apiClient, { apiClientSilent } from './apiClient';

class GoogleAuthService {
  /**
   * Verifica token do Google e retorna JWT do backend
   * @param {string} googleToken - Token recebido do Google
   * @returns {Promise<Object>} { access_token, expires_in, user_data }
   * @throws {Error} Se falhar
   */
  static async verifyGoogleToken(googleToken) {
    try {
      // Enviar token para backend validar
      const response = await apiClient.post('/api/v1/auth/google/verify', {
        token: googleToken,
      });

      // Backend retorna JWT + user data
      const data = response.data;

      if (!data.access_token) {
        throw new Error('Token não recebido do servidor');
      }

      // Salvar token no localStorage (mesmo fluxo de login tradicional)
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('usuarioEmail', data.email);

      if (data.expires_at) {
        localStorage.setItem('expires_at', data.expires_at.toString());
      } else if (data.expires_in) {
        const expiresAt = new Date().getTime() + (data.expires_in * 1000);
        localStorage.setItem('expires_at', expiresAt.toString());
      }

      return data;
    } catch (error) {
      // Error já foi tratado pelo apiClient (toast mostrado)
      // Re-throw para permitir tratamento adicional
      const message = error.friendlyMessage || error.message || 'Erro ao fazer login com Google';
      throw new Error(message);
    }
  }

  /**
   * Verifica se ainda faltam dados no perfil após Google signup
   * @param {Object} userData - Dados retornados do Google
   * @returns {boolean} true se faltam bloco/apartamento
   */
  static isProfileIncomplete(userData) {
    return !userData.bloco || !userData.apartamento;
  }

  /**
   * Log out limpa dados de autenticação
   */
  static logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('expires_at');
    localStorage.removeItem('usuarioEmail');
  }
}

export default GoogleAuthService;
```

**Arquivos Afetados**:
- `src/services/googleAuthService.js` - novo arquivo

---

### ⭐ FASE 3: Formulários (Semana 2)

#### 3️⃣ Implementar Formulário de Registro Tradicional
**Prioridade**: 🟠 ALTA  
**Esforço**: 1 hora  
**Depende de**: Nada (mas usa apiClient existente)

**Contexto**:
SignupPage.jsx atual só tem botões. Precisa de um formulário completo com validação.

**Checklist**:
- [ ] Criar componente SignupForm.jsx reutilizável
- [ ] Campos: email, senha, confirmar senha, nome, bloco, apartamento, telefone
- [ ] Validação Zod schema com regras de negócio
- [ ] React Hook Form integrado
- [ ] Integração com apiClient (POST /auth/register)
- [ ] Feedback visual (loading, erro, sucesso)
- [ ] Redirecionar após sucesso
- [ ] Link "Já tem conta? Faça login"

**Implementação**:

**File: `src/components/auth/SignupForm.jsx`**
```javascript
/**
 * SignupForm - Formulário de registro tradicional
 * Email + senha + dados de perfil
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import { useLoading } from '../../hooks/useLoading';
import apiClient from '../../services/apiClient';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import toast from 'react-hot-toast';

// Validação Zod
const signupSchema = z.object({
  email: z
    .string('Email obrigatório')
    .email('Email inválido')
    .toLowerCase(),
  
  password: z
    .string('Senha obrigatória')
    .min(8, 'Senha deve ter no mínimo 8 caracteres')
    .regex(/[A-Z]/, 'Deve conter letra maiúscula')
    .regex(/[0-9]/, 'Deve conter número')
    .regex(/[!@#$%^&*]/, 'Deve conter caractere especial (!@#$%^&*)'),
  
  confirmPassword: z.string('Confirmação obrigatória'),
  
  nome_completo: z
    .string('Nome obrigatório')
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(255, 'Nome muito longo'),
  
  bloco: z
    .string('Bloco obrigatório')
    .regex(/^[A-Z]$/, 'Bloco deve ser uma letra (A-Z)'),
  
  apartamento: z
    .string('Apartamento obrigatório')
    .regex(/^\d{3}$/, 'Apartamento deve ter 3 dígitos (ex: 101)'),
  
  telefone: z
    .string('Telefone obrigatório')
    .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, 'Formato: (11) 98765-4321')
    .optional()
    .or(z.literal('')),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword'],
});

function SignupForm() {
  const navigate = useNavigate();
  const { handleError } = useErrorHandler();
  const { loading, withLoading } = useLoading();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signupSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data) => {
    await withLoading(async () => {
      try {
        // Preparar dados (remover confirmPassword)
        const { confirmPassword, ...signupData } = data;

        // Chamar endpoint de registro
        const response = await apiClient.post('/api/v1/auth/register', signupData);

        // Se sucesso, salvar token (como no login)
        if (response.data.access_token) {
          localStorage.setItem('access_token', response.data.access_token);
          localStorage.setItem('usuarioEmail', response.data.email);
        }

        toast.success('Conta criada com sucesso!');
        
        // Redirecionar para home ou profile (dependendo de dados completos)
        setTimeout(() => {
          navigate('/');
        }, 1500);

      } catch (error) {
        handleError(error, 'Erro ao criar conta');
      }
    });
  };

  if (loading) return <LoadingSpinner text="Criando conta..." />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Email */}
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          {...register('email')}
          type="email"
          placeholder="seu@email.com"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
      </div>

      {/* Senha */}
      <div>
        <label className="block text-sm font-medium">Senha</label>
        <input
          {...register('password')}
          type="password"
          placeholder="Senha forte com maiúscula, número e !@#$"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}
      </div>

      {/* Confirmar Senha */}
      <div>
        <label className="block text-sm font-medium">Confirmar Senha</label>
        <input
          {...register('confirmPassword')}
          type="password"
          placeholder="Repita a senha"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.confirmPassword && <span className="text-red-500 text-sm">{errors.confirmPassword.message}</span>}
      </div>

      {/* Nome Completo */}
      <div>
        <label className="block text-sm font-medium">Nome Completo</label>
        <input
          {...register('nome_completo')}
          type="text"
          placeholder="João Silva"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.nome_completo && <span className="text-red-500 text-sm">{errors.nome_completo.message}</span>}
      </div>

      {/* Bloco e Apartamento em uma linha */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Bloco</label>
          <input
            {...register('bloco')}
            type="text"
            placeholder="A"
            maxLength="1"
            className="w-full px-3 py-2 border rounded-lg uppercase"
          />
          {errors.bloco && <span className="text-red-500 text-sm">{errors.bloco.message}</span>}
        </div>

        <div>
          <label className="block text-sm font-medium">Apartamento</label>
          <input
            {...register('apartamento')}
            type="text"
            placeholder="101"
            maxLength="3"
            className="w-full px-3 py-2 border rounded-lg"
          />
          {errors.apartamento && <span className="text-red-500 text-sm">{errors.apartamento.message}</span>}
        </div>
      </div>

      {/* Telefone (Opcional) */}
      <div>
        <label className="block text-sm font-medium">Telefone (Opcional)</label>
        <input
          {...register('telefone')}
          type="tel"
          placeholder="(11) 98765-4321"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.telefone && <span className="text-red-500 text-sm">{errors.telefone.message}</span>}
      </div>

      {/* Botão Criar Conta */}
      <button
        type="submit"
        className="w-full bg-emerald-600 text-white py-2 rounded-lg font-medium hover:bg-emerald-700"
      >
        Criar Conta
      </button>

      {/* Link Login */}
      <p className="text-center text-sm text-gray-600">
        Já tem conta? <a href="/login" className="text-emerald-600 hover:underline">Faça login</a>
      </p>
    </form>
  );
}

export default SignupForm;
```

**Arquivos Afetados**:
- `src/components/auth/SignupForm.jsx` - novo arquivo
- `src/components/auth/SignupPage.jsx` - será atualizado (atividade 8)

---

#### 4️⃣ Implementar Botão "Criar Conta com Google"
**Prioridade**: 🟠 ALTA  
**Esforço**: 45 min  
**Depende de**: 1️⃣, 2️⃣, 5️⃣

**Contexto**:
SignupPage tem botão visual, mas sem funcionalidade. Precisa integrar GoogleLogin e chamar verifyGoogleToken.

**Checklist**:
- [ ] Usar GoogleLogin do @react-oauth/google
- [ ] Callback onSuccess para receber token
- [ ] Enviar token para googleAuthService.verifyGoogleToken()
- [ ] Salvar JWT automaticamente
- [ ] Redirecionar se sucesso
- [ ] Mostrar erro se falha
- [ ] Mostrar loading durante verificação

**Implementação**:

**File: `src/components/auth/GoogleSignupButton.jsx`**
```javascript
/**
 * GoogleSignupButton - Botão para criar conta com Google
 */

import { GoogleLogin } from '@react-oauth/google';
import googleAuthService from '../../services/googleAuthService';
import { useNavigate } from 'react-router-dom';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import toast from 'react-hot-toast';

function GoogleSignupButton() {
  const navigate = useNavigate();
  const { handleError } = useErrorHandler();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      // credentialResponse.credential é o JWT do Google
      const googleToken = credentialResponse.credential;

      // Verificar token com backend
      const userData = await googleAuthService.verifyGoogleToken(googleToken);

      // Se faltam dados (bloco/apartamento), redirecionar para completar
      if (googleAuthService.isProfileIncomplete(userData)) {
        toast.info('Complete seus dados de residência');
        navigate('/complete-profile', { state: { userData } });
      } else {
        toast.success('Bem-vindo!');
        navigate('/');
      }

    } catch (error) {
      handleError(error, 'Erro ao criar conta com Google');
    }
  };

  const handleGoogleError = () => {
    handleError(new Error('Google login falhou'), 'Erro ao autenticar com Google');
  };

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
        text="signup_with"
        size="large"
      />
    </div>
  );
}

export default GoogleSignupButton;
```

**Arquivos Afetados**:
- `src/components/auth/GoogleSignupButton.jsx` - novo arquivo

---

### ⭐ FASE 4: Fluxos Completos (Semana 2)

#### 7️⃣ Implementar Fluxo de Perfil Incompleto (Após Google)
**Prioridade**: 🟠 ALTA  
**Esforço**: 45 min  
**Depende de**: 4️⃣, 5️⃣

**Contexto**:
Se usuário se cadastra via Google, pode não ter bloco/apartamento. Deve apresentar formulário para completar dados.

**Checklist**:
- [ ] Criar página CompleteProfilePage.jsx
- [ ] Formulário simples: bloco + apartamento
- [ ] Enviar para PUT /users/me para atualizar
- [ ] Após sucesso, redirecionar para home
- [ ] Mostrar dados já preenchidos do Google

**Implementação**:

**File: `src/components/auth/CompleteProfilePage.jsx`**
```javascript
/**
 * CompleteProfilePage - Completar dados após Google signup
 * Coleta bloco e apartamento (dados básicos do Google já foram salvos)
 */

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import apiClient from '../../services/apiClient';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import { useLoading } from '../../hooks/useLoading';
import toast from 'react-hot-toast';

const profileSchema = z.object({
  bloco: z
    .string('Bloco obrigatório')
    .regex(/^[A-Z]$/, 'Bloco deve ser uma letra'),
  
  apartamento: z
    .string('Apartamento obrigatório')
    .regex(/^\d{3}$/, 'Apartamento deve ter 3 dígitos'),
});

function CompleteProfilePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { handleError } = useErrorHandler();
  const { loading, withLoading } = useLoading();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    mode: 'onBlur',
  });

  const userData = location.state?.userData || {};

  const onSubmit = async (data) => {
    await withLoading(async () => {
      try {
        await apiClient.put('/api/v1/users/me', {
          bloco: data.bloco,
          apartamento: data.apartamento,
        });

        toast.success('Perfil completado!');
        navigate('/');

      } catch (error) {
        handleError(error, 'Erro ao atualizar perfil');
      }
    });
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Bem-vindo, {userData.nome_completo}!</h1>
      <p className="text-gray-600 mb-6">Onde você mora no condomínio?</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Bloco</label>
            <input
              {...register('bloco')}
              type="text"
              placeholder="A"
              maxLength="1"
              className="w-full px-3 py-2 border rounded-lg uppercase"
            />
            {errors.bloco && <span className="text-red-500 text-sm">{errors.bloco.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium">Apartamento</label>
            <input
              {...register('apartamento')}
              type="text"
              placeholder="101"
              maxLength="3"
              className="w-full px-3 py-2 border rounded-lg"
            />
            {errors.apartamento && <span className="text-red-500 text-sm">{errors.apartamento.message}</span>}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white py-2 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? 'Salvando...' : 'Continuar'}
        </button>
      </form>
    </div>
  );
}

export default CompleteProfilePage;
```

**Rotas a Adicionar** (em App.jsx ou router):
```javascript
<Route path="/complete-profile" element={<CompleteProfilePage />} />
```

**Arquivos Afetados**:
- `src/components/auth/CompleteProfilePage.jsx` - novo arquivo
- `src/App.jsx` - adicionar rota

---

#### 8️⃣ Atualizar SignupPage.jsx com Formulário + Google
**Prioridade**: 🟠 ALTA  
**Esforço**: 30 min  
**Depende de**: 3️⃣, 4️⃣

**Contexto**:
SignupPage atual só mostra botões. Integrate SignupForm + GoogleSignupButton.

**Checklist**:
- [ ] Estado para alternar: "formulário" vs "opções"
- [ ] Botão "Criar com E-mail" abre formulário
- [ ] Botão de Google usa GoogleSignupButton
- [ ] UX: back button para voltar às opções
- [ ] Loading indicator durante process

**Implementação**:

**File: `src/components/auth/SignupPage.jsx`**
```javascript
/**
 * SignupPage - Página de registro
 * Alternancia entre: escolher método → preencher dados
 */

import { useState } from 'react';
import SignupForm from './SignupForm';
import GoogleSignupButton from './GoogleSignupButton';

function SignupPage() {
  const [method, setMethod] = useState(null); // null, 'email', 'google'

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        
        {method === null ? (
          // Escolher método
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-emerald-600 mb-2">Condessa da Penha</h1>
              <p className="text-gray-600">Crie sua conta para começar</p>
            </div>

            <button
              onClick={() => setMethod('email')}
              className="w-full bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700 transition"
            >
              Criar com E-mail
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Ou</span>
              </div>
            </div>

            <GoogleSignupButton />

            <p className="text-center text-sm text-gray-600">
              Já tem conta? <a href="/login" className="text-emerald-600 hover:underline font-medium">Faça login</a>
            </p>
          </div>

        ) : method === 'email' ? (
          // Formulário email
          <div>
            <button
              onClick={() => setMethod(null)}
              className="text-gray-600 hover:text-gray-800 mb-4 flex items-center gap-2"
            >
              ← Voltar
            </button>
            <SignupForm />
          </div>

        ) : null}

      </div>
    </div>
  );
}

export default SignupPage;
```

**Arquivos Afetados**:
- `src/components/auth/SignupPage.jsx` - reescrever

---

#### 10️⃣ Adicionar Google Login em LoginPage.jsx
**Prioridade**: 🟠 ALTA  
**Esforço**: 30 min  
**Depende de**: 1️⃣, 2️⃣, 5️⃣

**Contexto**:
LoginPage também deve permitir Google OAuth, com mesmo fluxo que signup.

**Checklist**:
- [ ] Copiar GoogleLogin da signup
- [ ] Callback onSuccess com googleAuthService
- [ ] Redirecionar se sucesso
- [ ] Mostrar erro se falha
- [ ] Se usuário não existe no Google → sugerir criar conta

**Implementação**:

**File: `src/components/auth/GoogleLoginButton.jsx`**
```javascript
/**
 * GoogleLoginButton - Botão para fazer login com Google
 */

import { GoogleLogin } from '@react-oauth/google';
import googleAuthService from '../../services/googleAuthService';
import { useNavigate } from 'react-router-dom';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import toast from 'react-hot-toast';

function GoogleLoginButton() {
  const navigate = useNavigate();
  const { handleError } = useErrorHandler();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const googleToken = credentialResponse.credential;
      const userData = await googleAuthService.verifyGoogleToken(googleToken);

      toast.success('Bem-vindo!');
      navigate('/');

    } catch (error) {
      // Verificar se erro é "usuário não existe"
      if (error.message.includes('não encontrado') || error.message.includes('não existe')) {
        toast.error('Usuário não cadastrado. Crie uma conta!');
        setTimeout(() => navigate('/signup'), 1500);
      } else {
        handleError(error, 'Erro ao fazer login com Google');
      }
    }
  };

  const handleGoogleError = () => {
    handleError(new Error('Google login falhou'), 'Erro ao autenticar com Google');
  };

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
        text="signin_with"
        size="large"
      />
    </div>
  );
}

export default GoogleLoginButton;
```

**File: `src/components/auth/LoginPage.jsx`** (atualizar)
```javascript
// Adicionar import
import GoogleLoginButton from './GoogleLoginButton';

// No formulário, adicionar após botão login:
<div className="relative my-6">
  <div className="absolute inset-0 flex items-center">
    <div className="w-full border-t border-gray-300"></div>
  </div>
  <div className="relative flex justify-center text-sm">
    <span className="px-2 bg-white text-gray-500">Ou</span>
  </div>
</div>

<GoogleLoginButton />
```

**Arquivos Afetados**:
- `src/components/auth/GoogleLoginButton.jsx` - novo arquivo
- `src/components/auth/LoginPage.jsx` - adicionar GoogleLoginButton

---

#### 9️⃣ Adicionar Tratamento de Erros Específicos
**Prioridade**: 🟡 MÉDIA  
**Esforço**: 30 min  
**Depende de**: 4️⃣, 10️⃣

**Contexto**:
Erros de OAuth podem ser diferentes dos erros tradicionais. Precisam de mensagens claras.

**Checklist**:
- [ ] Tratar: token inválido/expirado
- [ ] Tratar: email já cadastrado (com outro método)
- [ ] Tratar: usuário não encontrado (para login)
- [ ] Tratar: servidor Google indisponível
- [ ] Mensagens em português claro
- [ ] Sugestões de ação ao usuário

**Implementação no googleAuthService**:

```javascript
// Adicionar ao googleAuthService.js:

class GoogleAuthService {
  static parseGoogleError(error) {
    const message = error.message || '';

    if (message.includes('email já cadastrado')) {
      return {
        message: 'Este email já está cadastrado com outro método',
        action: 'Faça login com suas credenciais',
        link: '/login'
      };
    }

    if (message.includes('não encontrado')) {
      return {
        message: 'Este email não está cadastrado',
        action: 'Crie uma nova conta',
        link: '/signup'
      };
    }

    if (message.includes('token inválido')) {
      return {
        message: 'Token do Google inválido ou expirado',
        action: 'Tente novamente',
        link: null
      };
    }

    return {
      message: 'Erro ao autenticar com Google',
      action: null,
      link: null
    };
  }
}
```

**Arquivos Afetados**:
- `src/services/googleAuthService.js` - adicionar parseGoogleError

---

### ⭐ FASE 5: UX & Visual (Semana 3)

#### 1️⃣1️⃣ Adicionar Indicador Visual de Método de Autenticação
**Prioridade**: 🟡 MÉDIA  
**Esforço**: 30 min  
**Depende de**: 8️⃣, 10️⃣

**Contexto**:
Usuário deve saber se se cadastrou via Google ou E-mail. Mostrar badge no perfil.

**Checklist**:
- [ ] Backend retorna `auth_method` (google ou email)
- [ ] ProfilePage mostra badge "Google" ou "Email"
- [ ] (Opcional) Permitir vincular conta Google a email existente
- [ ] Estilo visual claro para cada método

**Implementação**:

**File: `src/components/profile/AuthMethodBadge.jsx`**
```javascript
/**
 * AuthMethodBadge - Mostra como usuário se autenticou
 */

function AuthMethodBadge({ authMethod }) {
  const styles = {
    google: 'bg-blue-100 text-blue-800 border-blue-300',
    email: 'bg-green-100 text-green-800 border-green-300',
  };

  const icons = {
    google: '🔐',
    email: '📧',
  };

  const labels = {
    google: 'Cadastrado com Google',
    email: 'Cadastrado por E-mail',
  };

  return (
    <div className={`px-3 py-1 rounded-full border text-sm font-medium ${styles[authMethod] || styles.email}`}>
      <span className="mr-2">{icons[authMethod] || icons.email}</span>
      {labels[authMethod] || labels.email}
    </div>
  );
}

export default AuthMethodBadge;
```

**ProfilePage integration**:
```javascript
import { useEffect, useState } from 'react';
import apiClient from '../../services/apiClient';
import AuthMethodBadge from './AuthMethodBadge';

function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      const response = await apiClient.get('/api/v1/users/me');
      setUser(response.data);
    };
    loadProfile();
  }, []);

  return (
    <div>
      {/* ... outros dados ... */}
      {user?.auth_method && (
        <AuthMethodBadge authMethod={user.auth_method} />
      )}
    </div>
  );
}
```

**Arquivos Afetados**:
- `src/components/profile/AuthMethodBadge.jsx` - novo arquivo
- `src/components/profile/ProfilePage.jsx` - integrar badge

---

### ⭐ FASE 6: Testes (Semana 3)

#### 1️⃣2️⃣ Testar Fluxos Completos
**Prioridade**: 🔴 CRÍTICA  
**Esforço**: 2 horas  
**Depende de**: Tudo acima

**Contexto**:
Garantir que ambos os fluxos (tradicional + Google) funcionam completamente.

**Checklist Testes Manuais**:
- [ ] **Registro tradicional completo**
  - [ ] Preencher todos os campos
  - [ ] Validação de email (formato válido)
  - [ ] Validação de senha (força)
  - [ ] Validação de bloco (letra 1 char)
  - [ ] Validação de apartamento (3 dígitos)
  - [ ] Submeter form
  - [ ] Toast sucesso
  - [ ] Redirecionar para home
  - [ ] Verificar token em localStorage

- [ ] **Registro Google completo**
  - [ ] Clicar "Criar com Google"
  - [ ] Completar fluxo Google
  - [ ] Retornar para app com token
  - [ ] Se faltam bloco/apt → pedir dados
  - [ ] Salvar dados
  - [ ] Redirecionar para home

- [ ] **Login tradicional**
  - [ ] Ir para /login
  - [ ] Preencher email + senha corretos
  - [ ] Submeter
  - [ ] Toast sucesso
  - [ ] Redirecionar para home
  - [ ] Executar requisição autenticada (deve funcionar)

- [ ] **Login Google**
  - [ ] Clicar "Entrar com Google"
  - [ ] Completar fluxo Google
  - [ ] Token salvo em localStorage
  - [ ] Redirecionar para home
  - [ ] Requisição autenticada funciona

- [ ] **Casos de Erro**
  - [ ] Email duplicado (registro) → mensagem clara
  - [ ] Senha fraca → feedback validação
  - [ ] Token Google inválido → mensagem erro
  - [ ] Google token expirado → sugerir fazer login novamente
  - [ ] Servidor backend down → retry automático funciona

- [ ] **Edge Cases**
  - [ ] Fechar aba do Google, voltar → app aguarda
  - [ ] Múltiplas abas abertas → sync localStorage
  - [ ] Logout em uma aba → outra aba redireciona para login
  - [ ] Refresh página após login → mantém token

**Checklist Testes Automatizados** (Future):
```javascript
// Exemplo de teste (usando Vitest/Jest)
describe('Google OAuth Flow', () => {
  test('Signup com Google e completar perfil', async () => {
    // 1. Clicar GoogleLogin
    // 2. Mock google response
    // 3. Verificar verifyGoogleToken foi chamado
    // 4. Se faltam dados, redireciona para CompleteProfilePage
    // 5. Preencher bloco + apt
    // 6. Verificar PUT /users/me foi chamado
    // 7. Verificar redireciona para home
  });

  test('Erro email duplicado', async () => {
    // Mock backend retorna 409 Conflict
    // Verificar mensagem de erro mostrada
  });
});
```

**Scripts de teste** (adicionar ao package.json):
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

**Arquivos Afetados**:
- Potencialmente: todos os arquivos implementados
- Novos: `src/__tests__/oauth.test.js` (se rodar testes)

---

## 📊 Resumo Executivo

### Estrutura de Implementação

```
Setup (1 dia)
├── 1. Instalar Google OAuth (5 min)
├── 2. Configurar Provider (15 min)
└── 6. Env vars (10 min)

Backend Integration (1-2 dias)
└── 5. Google Auth Service (30 min)

Forms & UI (2-3 dias)
├── 3. SignupForm tradicional (1 hora)
├── 4. GoogleSignupButton (45 min)
├── 7. CompleteProfilePage (45 min)
├── 8. SignupPage (30 min)
└── 10. GoogleLoginButton + LoginPage (30 min)

Polish (1-2 dias)
├── 9. Tratamento de erros (30 min)
├── 11. Auth Method Badge (30 min)
└── 12. Testes (2 horas)

Total: 5-7 dias sprint (8 horas/dia)
```

### Dependências Técnicas

```
@react-oauth/google ^0.12.0    ← Backend necessário
react-hook-form ^7.62.0        ← Já tem
zod ^4.1.1                      ← Já tem
react-router-dom ^7.6.3         ← Já tem
axios ^1.11.0 (apiClient)       ← Já tem
react-hot-toast ^2.6.0          ← Já tem
```

### Backend Requirements

Estes endpoints são necessários:
```
POST   /api/v1/auth/google/verify    ← Novo
PUT    /api/v1/users/me              ← Existente (atualizar)
```

### Ganhos Esperados

- ✅ Registro mais rápido com Google
- ✅ Menos fricção (sem precisar decorar senha)
- ✅ Melhor UX para novos usuários
- ✅ Flexibilidade: tradicional + OAuth
- ✅ Segurança via Google (2FA, login seguro)

---

## 🚀 Próximos Passos

1. **Semana 1**: Setup + SignupForm + GoogleSignupButton
2. **Semana 2**: CompleteProfile + LoginPage + GoogleLogin
3. **Semana 3**: Testes + Polish + Deploy

---

**Documento gerado**: 17 de Fevereiro de 2026  
**Versão**: 1.0  
**Status**: 📋 Pronto para implementação
