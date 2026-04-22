import { createRouter, createWebHistory } from 'vue-router'

// Landing & Auth
import Landing from './components/Landing.vue'
import Login from './views/Login.vue'
import Signup from './views/Signup.vue'
import ForgotPassword from './views/ForgotPassword.vue'
import VerifyCode from './views/VerifyCode.vue'
import ResetPassword from './views/ResetPassword.vue'
import PasswordSuccess from './views/PasswordSuccess.vue'

// Student Signup Flow
import SignupStep1 from './views/SignupStep1.vue'
import SignupStep2 from './views/SignupStep2.vue'
import SignupStep3 from './views/SignupStep3.vue'

// Client Signup Flow
import ClientStep1 from './views/ClientSignupStep1.vue'
import ClientStep2 from './views/ClientSignupStep2.vue'
import ClientStep3 from './views/ClientSignupStep3.vue'

// Student Pages
import Home from './Home.vue'
import Community from './Community.vue'
import Profile from './components/Profile.vue'
import Settings from './components/Settings.vue'
import Saved from './components/Saved.vue'
import Report from './components/Report.vue'
import ProjectDetails from './components/ProjectDetails.vue'
import ApplyProject from './components/ApplyProject.vue'

// Client Pages
import ClientHome from './components/ClientHome.vue'
import ClientProfile from './components/ClientProfile.vue'
import ClientSettings from './components/ClientSettings.vue'
import ClientSaved from './components/ClientSaved.vue'
import ClientReport from './components/ClientReport.vue'
import ClientCommunity from './components/ClientCommunity.vue'
import Payment from './components/Payment.vue'
import FreelancerProfile from './components/FreelancerProfile.vue'

const routes = [
  // 🔹 Landing Page
  { path: '/', name: 'Landing', component: Landing },
  
  // 🔹 Auth & Recovery
  { path: '/login', name: 'Login', component: Login },
  { path: '/signup', name: 'Signup', component: Signup },
  { path: '/forgot-password', name: 'ForgotPassword', component: ForgotPassword },
  { path: '/verify-code', name: 'VerifyCode', component: VerifyCode },
  { path: '/reset-password', name: 'ResetPassword', component: ResetPassword },
  { path: '/password-success', name: 'PasswordSuccess', component: PasswordSuccess },
  
  // 🔹 Student Signup Flow
  { path: '/signup/step1', name: 'StudentStep1', component: SignupStep1 },
  { path: '/signup/step2', name: 'StudentStep2', component: SignupStep2 },
  { path: '/signup/step3', name: 'StudentStep3', component: SignupStep3 },
  
  // 🔹 Client Signup Flow
  { path: '/client-signup/step1', name: 'ClientStep1', component: ClientStep1 },
  { path: '/client-signup/step2', name: 'ClientStep2', component: ClientStep2 },
  { path: '/client-signup/step3', name: 'ClientStep3', component: ClientStep3 },
  
  // 🔹 Student Dashboard & Pages
  { path: '/student-home', name: 'StudentHome', component: Home },
  { path: '/community', name: 'Community', component: Community },
  { path: '/profile', name: 'Profile', component: Profile },
  { path: '/settings', name: 'Settings', component: Settings },
  { path: '/saved', name: 'Saved', component: Saved },
  { path: '/report', name: 'Report', component: Report },
  { path: '/project', name: 'ProjectDetails', component: ProjectDetails },
  { path: '/apply', name: 'ApplyProject', component: ApplyProject },
  
  // 🔹 Client Dashboard & Pages
  { path: '/client-home', name: 'ClientHome', component: ClientHome },
  { path: '/client-profile', name: 'ClientProfile', component: ClientProfile },
  { path: '/client-settings', name: 'ClientSettings', component: ClientSettings },
  { path: '/client-saved', name: 'ClientSaved', component: ClientSaved },
  { path: '/client-report', name: 'ClientReport', component: ClientReport },
  { path: '/client-community', name: 'ClientCommunity', component: ClientCommunity },
  { path: '/payment', name: 'Payment', component: Payment },
  { path: '/freelancer/:name', name: 'FreelancerProfile', component: FreelancerProfile }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router