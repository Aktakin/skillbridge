@echo off
echo PORT=5000 > .env
echo NODE_ENV=development >> .env
echo MONGODB_URI=mongodb+srv://skillbridge:skillbridge123@cluster0.abcde.mongodb.net/skillbridge?retryWrites=true^&w=majority >> .env
echo JWT_SECRET=your-super-secret-jwt-key-here-change-in-production-123456789 >> .env
echo FRONTEND_URL=http://localhost:3000 >> .env
echo ✅ Environment file created successfully!
type .env

