# Supabase 마이그레이션 가이드

## Supabase 연결 정보 확인 방법

1. Supabase 대시보드 (https://supabase.com/dashboard)에 로그인
2. 프로젝트 선택
3. Settings > Database 메뉴로 이동
4. "Connection string" 섹션에서 "URI" 형식의 연결 문자열 복사

## 연결 문자열 형식

Supabase는 두 가지 연결 방식을 제공합니다:

### 1. 직접 연결 (Direct connection)
```
postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

### 2. 연결 풀러 (Connection Pooler) - 권장
```
postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
```

## 환경 변수 설정

`.env.local` 파일에 다음을 추가하세요:

```env
DATABASE_URL="[Supabase에서 복사한 연결 문자열]"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

## 마이그레이션 실행

연결 문자열을 설정한 후:

```bash
npx prisma generate
npx prisma migrate dev --name init_supabase
```

## 문제 해결

### 연결 오류가 발생하는 경우:
1. Supabase 대시보드에서 Database > Settings > Connection Pooling이 활성화되어 있는지 확인
2. 방화벽 설정 확인 (Supabase는 기본적으로 모든 IP를 허용)
3. 비밀번호에 특수문자가 있는 경우 URL 인코딩 필요:
   - `!` → `%21`
   - `(` → `%28`
   - `)` → `%29`

### SSL 연결 오류가 발생하는 경우:
연결 문자열 끝에 `?sslmode=require` 추가
