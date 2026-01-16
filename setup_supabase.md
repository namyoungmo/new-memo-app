# Supabase 마이그레이션 설정 가이드

## 방법 1: Supabase 대시보드에서 직접 실행 (권장)

1. Supabase 대시보드 (https://supabase.com/dashboard)에 로그인
2. 프로젝트 선택
3. SQL Editor 메뉴로 이동
4. `supabase_migration.sql` 파일의 내용을 복사하여 실행

## 방법 2: Prisma 마이그레이션 사용

### 1. Supabase 연결 문자열 확인

Supabase 대시보드에서:
- Settings > Database > Connection string
- "URI" 형식의 연결 문자열 복사

### 2. 환경 변수 설정

`.env.local` 파일 생성 또는 수정:

```env
DATABASE_URL="[Supabase에서 복사한 연결 문자열]"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

**비밀번호에 특수문자가 있는 경우 URL 인코딩 필요:**
- `!` → `%21`
- `(` → `%28`
- `)` → `%29`

예시:
```
DATABASE_URL="postgresql://postgres:%21Test123456789%29%29%28%28@db.gljyscxhqyyvyymyqycv.supabase.co:5432/postgres?sslmode=require"
```

### 3. 마이그레이션 실행

```bash
# Prisma Client 재생성
npx prisma generate

# 마이그레이션 실행
npx prisma migrate dev --name init_supabase
```

## 방법 3: Supabase CLI 사용

```bash
# Supabase CLI 설치 (필요한 경우)
npm install -g supabase

# Supabase 로그인
supabase login

# 프로젝트 연결
supabase link --project-ref gljyscxhqyyvyymyqycv

# 마이그레이션 적용
npx prisma migrate deploy
```

## 연결 문제 해결

### 연결 오류가 발생하는 경우:

1. **Supabase 대시보드에서 연결 정보 확인**
   - Settings > Database > Connection string
   - 정확한 호스트, 포트, 사용자명 확인

2. **방화벽 설정 확인**
   - Supabase는 기본적으로 모든 IP를 허용하지만, 프로젝트 설정 확인

3. **SSL 모드 확인**
   - 연결 문자열에 `?sslmode=require` 추가

4. **연결 풀러 사용**
   - Settings > Database > Connection Pooling 활성화
   - 연결 풀러 포트(6543) 사용

## 현재 설정된 정보

- 프로젝트 URL: https://gljyscxhqyyvyymyqycv.supabase.co
- 프로젝트 참조: gljyscxhqyyvyymyqycv
- 데이터베이스: PostgreSQL

## 다음 단계

마이그레이션이 완료되면:
1. `npx prisma generate` 실행하여 Prisma Client 업데이트
2. 애플리케이션 재시작
3. 데이터베이스 연결 테스트
