import React, { useState, useEffect } from 'react'
import { initializeApp, getApps, getApp } from 'firebase/app'
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  onSnapshot
} from 'firebase/firestore'
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth'
import {
  AlertCircle,
  Ticket,
  MessageSquare,
  User,
  LogOut,
  Plus,
  Send,
  Clock,
  Film,
  Tv,
  Theater,
  Calendar,
  Star,
  Popcorn,
  ShoppingCart,
  Edit,
  Trash2,
  Crown,
  Clapperboard,
  UserCircle,
  Eye,
  Filter,
  X,
  CheckCircle,
  Info,
  Users,
  FileText
} from 'lucide-react'

// Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBEvM5R_8zOdNe3zz7KY_GueRGjI23eo5A",
  authDomain: "tickets-4d8c7.firebaseapp.com",
  projectId: "tickets-4d8c7",
  storageBucket: "tickets-4d8c7.firebasestorage.app",
  messagingSenderId: "1010293304372",
  appId: "1:1010293304372:web:edb97ed01a4a3e9598ae61",
  measurementId: "G-YSRR57WE8G",
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
const db = getFirestore(app)
const auth = getAuth(app)

// Temas cinematográficos con colores dorados, rojos y negros
const themes = {
  user: {
    primary: "from-gray-900 via-red-900 to-black",
    secondary: "bg-red-600",
    accent: "red",
    card: "bg-gradient-to-br from-amber-50 to-red-50",
    button: "bg-red-600 hover:bg-red-700",
    badge: "bg-red-100 text-red-900 border-red-300",
    icon: Film,
    iconColor: "text-red-600",
    title: "Espectador VIP",
    headerBg: "bg-black/40",
    borderColor: "border-amber-500/30",
  },
  operator: {
    primary: "from-indigo-900 via-purple-900 to-blue-900",
    secondary: "bg-purple-600",
    accent: "purple",
    card: "bg-gradient-to-br from-purple-50 to-indigo-50",
    button: "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700",
    badge: "bg-purple-100 text-purple-900 border-purple-300",
    icon: Clapperboard,
    iconColor: "text-purple-600",
    title: "Staff de Cine",
    headerBg: "bg-purple-900/40",
    borderColor: "border-purple-500/30",
  },
  admin: {
    primary: "from-amber-900 via-yellow-700 to-orange-900",
    secondary: "bg-amber-500",
    accent: "amber",
    card: "bg-gradient-to-br from-yellow-50 to-amber-50",
    button: "bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700",
    badge: "bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-900 border-amber-400",
    icon: Crown,
    iconColor: "text-amber-500",
    title: "Director de Cine",
    headerBg: "bg-gradient-to-r from-amber-900/40 to-yellow-900/40",
    borderColor: "border-amber-500/50",
  },
}

const authService = {
  getToken: () => (typeof window !== "undefined" ? localStorage.getItem("token") : null),
  setToken: (token) => localStorage.setItem("token", token),
  removeToken: () => localStorage.removeItem("token"),
  getUser: () => {
    if (typeof window === "undefined") return null
    const user = localStorage.getItem("user")
    return user ? JSON.parse(user) : null
  },
  setUser: (user) => localStorage.setItem("user", JSON.stringify(user)),
  removeUser: () => localStorage.removeItem("user"),

  async login(email, password) {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const token = await userCredential.user.getIdToken()
    return { user: userCredential.user, token }
  },

  async register(email, password, role = "user") {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const token = await userCredential.user.getIdToken()

    await addDoc(collection(db, "users"), {
      uid: userCredential.user.uid,
      email,
      role,
      created_at: serverTimestamp(),
    })

    return { user: userCredential.user, token }
  },

  async getUserRole(uid) {
    const usersRef = collection(db, "users")
    const q = query(usersRef, where("uid", "==", uid))
    const snapshot = await getDocs(q)

    if (!snapshot.empty) {
      return snapshot.docs[0].data().role
    }
    return "user"
  },

  async signOut() {
    await firebaseSignOut(auth)
    this.removeToken()
    this.removeUser()
  },
}

// Componente CinemaTicket con bordes perforados
function CinemaTicket({ children, role = "user", className = "" }) {
  const theme = themes[role]
  return (
    <div className={`relative ${className}`}>
      {/* Bordes perforados superiores */}
      <div className="absolute -top-2 left-0 right-0 flex justify-around z-10">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-3 h-3 bg-amber-100 rounded-full shadow-sm border border-amber-200"></div>
        ))}
      </div>
      
      {/* Cuerpo del ticket */}
      <div
        className={`${theme.card} border-2 border-dashed border-amber-400 rounded-lg p-6 shadow-xl relative overflow-hidden`}
      >
        {/* Patrón de fondo decorativo */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 11px)",
            }}
          ></div>
        </div>
        
        {/* Contenido principal */}
        <div className="relative z-10">{children}</div>
        
        {/* Efecto de código de barras en la parte inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-12 opacity-10 flex items-end">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="flex-1 bg-amber-800 mx-px" style={{ height: `${Math.random() * 100}%` }}></div>
          ))}
        </div>
      </div>
      
      {/* Bordes perforados inferiores */}
      <div className="absolute -bottom-2 left-0 right-0 flex justify-around z-10">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-3 h-3 bg-amber-100 rounded-full shadow-sm border border-amber-200"></div>
        ))}
      </div>
    </div>
  )
}

// Componente AuthScreen
function AuthScreen({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("user")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!email || !password) {
      setError("Por favor completa todos los campos")
      return
    }
    setError("")
    setLoading(true)
    try {
      if (!isLogin) {
        await authService.register(email, password, role)
        alert("🎬 ¡Bienvenido al Cinema! Usuario registrado exitosamente. Por favor inicia sesión.")
        setIsLogin(true)
        setPassword("")
      } else {
        const { user: firebaseUser, token } = await authService.login(email, password)
        authService.setToken(token)
        const userRole = await authService.getUserRole(firebaseUser.uid)
        const user = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          role: userRole,
        }
        authService.setUser(user)
        onLogin(user)
      }
    } catch (err) {
      let errorMessage = err.message
      if (errorMessage.includes("invalid-credential") || errorMessage.includes("wrong-password")) {
        errorMessage = "🚫 Credenciales inválidas. Verifica tu email y contraseña."
      } else if (errorMessage.includes("email-already-in-use")) {
        errorMessage = "📧 Este email ya está registrado. Intenta iniciar sesión."
      } else if (errorMessage.includes("user-not-found")) {
        errorMessage = "👤 Usuario no encontrado. Regístrate primero."
      }
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Efectos de luz cinematográfica */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        <CinemaTicket role={role} className="mb-8">
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <Popcorn className="w-16 h-16 text-red-600 cinema-glow" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2" style={{ fontFamily: "Georgia, serif" }}>
              🎬 CINEMA TICKETS
            </h1>
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <p className="text-sm font-semibold">Sistema de Gestión de Entradas</p>
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
          </div>
          
          {error && (
            <div className="bg-red-100 border-2 border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2 animate-fadeInUp">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">📧 Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu-email@cinema.com"
                className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-gray-900 shadow-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">🔒 Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="••••••••"
                className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-gray-900 shadow-sm"
              />
            </div>
            {!isLogin && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">
                  🎭 Tipo de Acceso
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-gray-900 font-semibold shadow-sm"
                >
                  <option value="user">🎬 Espectador VIP</option>
                  <option value="operator">🎥 Staff de Cine</option>
                  <option value="admin">👑 Director de Cine</option>
                </select>
              </div>
            )}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold uppercase tracking-wide shadow-lg text-lg animate-pulseGlow"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  PROCESANDO...
                </span>
              ) : isLogin ? (
                "🎟️ ENTRAR AL CINE"
              ) : (
                "🎫 OBTENER PASE"
              )}
            </button>
          </div>
          
          <div className="mt-6 text-center border-t-2 border-dashed border-amber-300 pt-4">
            <button
              onClick={() => {
                setIsLogin(!isLogin)
                setError("")
                setPassword("")
              }}
              className="text-red-700 hover:text-red-800 font-bold uppercase text-sm tracking-wide transition"
            >
              {isLogin ? "¿Primera vez? Obtén tu pase →" : "¿Ya tienes pase? Entra aquí →"}
            </button>
          </div>
        </CinemaTicket>
        
        <div className="text-center mt-4 text-amber-200 text-xs opacity-75">
          <p>🔐 Autenticación segura con Firebase</p>
        </div>
      </div>
    </div>
  )
}

function TicketSystem() {
  const [user, setUser] = useState(null)
  const [currentView, setCurrentView] = useState("tickets")
  const [tickets, setTickets] = useState([])
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [interactions, setInteractions] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [myTickets, setMyTickets] = useState([])
  const [newTicket, setNewTicket] = useState({
    title: "",
    description: "",
    ticket_type: "peliculas",
  })
  const [newMessage, setNewMessage] = useState("")
  const [purchaseFormTicket, setPurchaseFormTicket] = useState(null)
  const [editingItem, setEditingItem] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [filterType, setFilterType] = useState("all")
  const [showFilters, setShowFilters] = useState(false)

  const showToast = (message, type = "success") => {
    const toast = document.createElement("div")
    toast.className = `fixed top-4 right-4 px-6 py-4 rounded-lg shadow-2xl z-50 font-bold text-white transform transition-all duration-300 animate-slideIn ${
      type === "success"
        ? "bg-green-600"
        : type === "error"
          ? "bg-red-600"
          : type === "warning"
            ? "bg-amber-600"
            : "bg-blue-600"
    }`
    toast.textContent = message
    document.body.appendChild(toast)

    setTimeout(() => {
      toast.style.animation = "slideOut 0.3s ease-in"
      setTimeout(() => document.body.removeChild(toast), 300)
    }, 3000)
  }

  useEffect(() => {
    const savedUser = authService.getUser()
    if (savedUser) setUser(savedUser)

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRole = await authService.getUserRole(firebaseUser.uid)
        const user = { uid: firebaseUser.uid, email: firebaseUser.email, role: userRole }
        authService.setUser(user)
        setUser(user)
      } else {
        setUser(null)
      }
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    if (user) {
      loadTickets()
      if (user.role === "user" || user.role === "admin") {
        loadMyTickets()
      }
      if (user.role === "admin") {
        loadUsers()
      }
    }
  }, [user])

  const loadTickets = async () => {
    setLoading(true)
    try {
      const ticketsRef = collection(db, "tickets")
      const q = query(ticketsRef, orderBy("created_at", "desc"))
      const snapshot = await getDocs(q)
      const ticketsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        created_at: doc.data().created_at?.toDate?.() || new Date(),
      }))
      setTickets(ticketsData)
    } catch (err) {
      console.error("Comprando ticket:", err)
      showToast("Comprado ", "error")
    } finally {
      setLoading(false)
    }
  }

  const loadUsers = async () => {
    try {
      const usersRef = collection(db, "users")
      const snapshot = await getDocs(usersRef)
      const usersData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        created_at: doc.data().created_at?.toDate?.() || new Date(),
      }))
      setUsers(usersData)
    } catch (err) {
      console.error("Error cargando usuarios:", err)
      showToast("Error al cargar usuarios", "error")
    }
  }

  const loadMyTickets = async () => {
    if (!user) return
    try {
      const ticketsRef = collection(db, "tickets")
      const q = query(ticketsRef, where("created_by", "==", user.uid), orderBy("created_at", "desc"))
      const snapshot = await getDocs(q)
      const ticketsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        created_at: doc.data().created_at?.toDate?.() || new Date(),
      }))
      setMyTickets(ticketsData)
    } catch (err) {
      console.error("Comprando ticket:", err)
      showToast("Comprado", "error")
    }
  }

  const handlePurchaseTicket = async () => {
    if (!purchaseFormTicket) return
    try {
      const newTicketData = {
        title: purchaseFormTicket.title,
        description: purchaseFormTicket.description,
        ticket_type: purchaseFormTicket.ticket_type,
        status: "open",
        created_by: user.uid,
        created_by_email: user.email,
        created_at: serverTimestamp(),
        source_ticket_id: purchaseFormTicket.id,
      }

      await addDoc(collection(db, "tickets"), newTicketData)

      showToast("🎉 Ticket obtenido exitosamente. Revisa en Mis Tickets", "success")
      setPurchaseFormTicket(null)
      await loadTickets()
      await loadMyTickets()
    } catch (err) {
      console.error("Error al obtener el ticket:", err)
      showToast("Error al obtener el ticket: " + err.message, "error")
    }
  }

  const loadInteractions = async (ticketId) => {
    try {
      const interactionsRef = collection(db, "interactions")
      const q = query(interactionsRef, where("ticketId", "==", ticketId), orderBy("created_at", "asc"))
      const snapshot = await getDocs(q)
      const interactionsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        created_at: doc.data().created_at?.toDate?.() || new Date(),
      }))
      setInteractions(interactionsData)
    } catch (err) {
      console.error("Error cargando interacciones:", err)
      setInteractions([])
    }
  }

  const handleCreateTicket = async () => {
    if (!newTicket.title || !newTicket.description) {
      showToast("Por favor completa todos los campos", "warning")
      return
    }
    try {
      await addDoc(collection(db, "tickets"), {
        title: newTicket.title,
        description: newTicket.description,
        ticket_type: newTicket.ticket_type,
        status: "open",
        created_by: user.uid,
        created_by_email: user.email,
        created_at: serverTimestamp(),
      })

      setNewTicket({ title: "", description: "", ticket_type: "peliculas" })
      await loadTickets()
      if (user.role === "user" || user.role === "admin") await loadMyTickets()
      setCurrentView("tickets")
      showToast("🎬 Ticket creado exitosamente", "success")
    } catch (err) {
      showToast("Error creando ticket: " + err.message, "error")
    }
  }

  const handleSendMessage = async () => {
    if (!selectedTicket || !newMessage.trim()) return
    try {
      await addDoc(collection(db, "interactions"), {
        ticketId: selectedTicket.id,
        message: newMessage,
        author: user.email,
        authorRole: user.role,
        created_at: serverTimestamp(),
      })

      setNewMessage("")
      await loadInteractions(selectedTicket.id)
      showToast("💬 Comentario enviado", "success")
    } catch (err) {
      showToast("Error enviando mensaje: " + err.message, "error")
    }
  }

  const handleEditTicket = async () => {
    try {
      const ticketRef = doc(db, "tickets", editingItem.id)
      await updateDoc(ticketRef, {
        title: editForm.title,
        description: editForm.description,
        ticket_type: editForm.ticket_type,
        status: editForm.status || "open",
      })

      setEditingItem(null)
      setEditForm({})
      await loadTickets()
      if (user.role === "user" || user.role === "admin") await loadMyTickets()
      showToast("✏️ Ticket actualizado correctamente", "success")
    } catch (err) {
      showToast("Error actualizando ticket: " + err.message, "error")
    }
  }

  const handleDeleteTicket = async (id) => {
    if (!confirm("¿Eliminar este ticket? Esta acción no se puede deshacer.")) return
    try {
      await deleteDoc(doc(db, "tickets", id))

      const interactionsRef = collection(db, "interactions")
      const q = query(interactionsRef, where("ticketId", "==", id))
      const snapshot = await getDocs(q)
      snapshot.forEach((docSnap) => deleteDoc(doc(db, "interactions", docSnap.id)))

      await loadTickets()
      if (user.role === "user" || user.role === "admin") await loadMyTickets()
      showToast("🗑️ Ticket eliminado correctamente", "success")
    } catch (err) {
      showToast("Error eliminando ticket: " + err.message, "error")
    }
  }

  const handleEditInteraction = async () => {
    try {
      const interactionRef = doc(db, "interactions", editingItem.id)
      await updateDoc(interactionRef, {
        message: editForm.message,
      })

      setEditingItem(null)
      setEditForm({})
      if (selectedTicket) await loadInteractions(selectedTicket.id)
      showToast("✏️ Comentario actualizado", "success")
    } catch (err) {
      showToast("Error actualizando comentario: " + err.message, "error")
    }
  }

  const handleDeleteInteraction = async (id) => {
    if (!confirm("¿Eliminar este comentario?")) return
    try {
      await deleteDoc(doc(db, "interactions", id))
      if (selectedTicket) await loadInteractions(selectedTicket.id)
      showToast("🗑️ Comentario eliminado", "success")
    } catch (err) {
      showToast("Error eliminando comentario: " + err.message, "error")
    }
  }

  const handleToggleTicketStatus = async (ticketId, currentStatus) => {
    try {
      const ticketRef = doc(db, "tickets", ticketId)
      const newStatus = currentStatus === "open" ? "closed" : "open"
      await updateDoc(ticketRef, {
        status: newStatus,
      })

      await loadTickets()
      if (user.role === "user" || user.role === "admin") await loadMyTickets()
      showToast(`🔄 Ticket ${newStatus === "open" ? "disponible" : "no disponible"} correctamente`, "success")
    } catch (err) {
      showToast("Error actualizando estado: " + err.message, "error")
    }
  }

  const handleLogout = async () => {
    try {
      await authService.signOut()
      setUser(null)
      setCurrentView("tickets")
      setSelectedTicket(null)
      showToast("👋 Hasta pronto", "success")
    } catch (err) {
      console.error("Error al cerrar sesión:", err)
    }
  }

  const filteredTickets = tickets.filter(ticket => {
    if (filterType === "all") return true
    return ticket.ticket_type === filterType
  })

  if (!user) return <AuthScreen onLogin={setUser} />

  const theme = themes[user.role]
  const ThemeIcon = theme.icon

  const getTicketIcon = (type) => {
    switch (type) {
      case "peliculas":
        return <Film className="w-5 h-5" />
      case "series":
        return <Tv className="w-5 h-5" />
      case "estrenos":
        return <Star className="w-5 h-5" />
      case "eventos":
        return <Calendar className="w-5 h-5" />
      default:
        return <Theater className="w-5 h-5" />
    }
  }

  const formatDate = (date) => {
    if (!date) return "Fecha no disponible"
    if (date instanceof Date) {
      return date.toLocaleString("es-ES")
    }
    if (date?.toDate) {
      return date.toDate().toLocaleString("es-ES")
    }
    return "Fecha no disponible"
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.primary} p-4`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`${theme.headerBg} backdrop-blur-lg rounded-2xl p-6 mb-6 shadow-2xl border-2 ${theme.borderColor} animate-fadeInUp`}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className={`${theme.iconColor} bg-amber-500/20 p-4 rounded-xl border-2 border-amber-500/50 cinema-glow`}>
                <ThemeIcon className="w-12 h-12" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-amber-400 mb-1" style={{ fontFamily: "Georgia, serif" }}>
                  🎬 CINEMA SYSTEM
                </h1>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 ${theme.badge} rounded-full text-sm font-bold uppercase tracking-wide border-2`}
                  >
                    {theme.title}
                  </span>
                  <span className="text-amber-200 text-sm font-medium">{user.email}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600/80 hover:bg-red-600 text-white rounded-lg transition border-2 border-red-500 font-semibold shadow-lg"
            >
              <LogOut className="w-4 h-4" />
              Salir
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className={`${theme.headerBg} backdrop-blur-lg rounded-2xl p-2 mb-6 shadow-2xl border-2 ${theme.borderColor}`}>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setCurrentView("tickets")
                setSelectedTicket(null)
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-semibold ${
                currentView === "tickets" && !selectedTicket
                  ? `${theme.button} text-white shadow-lg`
                  : "text-amber-200 hover:bg-white/10"
              }`}
            >
              <Ticket className="w-4 h-4" />
              Cartelera
            </button>
            {(user.role === "user" || user.role === "admin") && (
              <>
                <button
                  onClick={() => {
                    setCurrentView("my-tickets")
                    setSelectedTicket(null)
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-semibold ${
                    currentView === "my-tickets" ? `${theme.button} text-white shadow-lg` : "text-amber-200 hover:bg-white/10"
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Mis Tickets
                </button>
                <button
                  onClick={() => {
                    setCurrentView("new-ticket")
                    setSelectedTicket(null)
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-semibold ${
                    currentView === "new-ticket" ? `${theme.button} text-white shadow-lg` : "text-amber-200 hover:bg-white/10"
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  Solicitar Ticket
                </button>
              </>
            )}
            {user.role === "admin" && (
              <button
                onClick={() => {
                  setCurrentView("users")
                  setSelectedTicket(null)
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition font-semibold ${
                  currentView === "users" ? `${theme.button} text-white shadow-lg` : "text-amber-200 hover:bg-white/10"
                }`}
              >
                <Users className="w-4 h-4" />
                Usuarios
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="bg-gradient-to-br from-amber-50 via-white to-red-50 rounded-2xl shadow-2xl overflow-hidden border-2 border-amber-400">
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block w-12 h-12 border-4 border-amber-300 border-t-red-600 rounded-full animate-spin"></div>
              <p className="mt-4 text-gray-700 font-semibold">Cargando...</p>
            </div>
          ) : selectedTicket ? (
            <div className="p-6">
              <button
                onClick={() => setSelectedTicket(null)}
                className="mb-4 text-gray-700 hover:text-gray-900 flex items-center gap-2 font-semibold transition"
              >
                ← Volver
              </button>
              <CinemaTicket role={user.role}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getTicketIcon(selectedTicket.ticket_type)}
                    <div>
                      <h3 className="font-bold text-xl text-gray-800">{selectedTicket.title}</h3>
                      <p className="text-sm text-gray-600 uppercase tracking-wide">{selectedTicket.ticket_type}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${
                      selectedTicket.status === "open"
                        ? "bg-green-100 text-green-800 border-2 border-green-300"
                        : "bg-gray-100 text-gray-800 border-2 border-gray-300"
                    }`}
                  >
                    {selectedTicket.status === "open" ? "Disponible" : "No disponible"}
                  </span>
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">{selectedTicket.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600 border-t-2 border-dashed border-amber-300 pt-4">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {selectedTicket.created_by_email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {formatDate(selectedTicket.created_at)}
                  </span>
                </div>
              </CinemaTicket>

              <div className="mt-6">
                <h4 className="font-bold text-lg mb-4 flex items-center gap-2 text-gray-800">
                  <MessageSquare className="w-5 h-5" />
                  Comentarios
                </h4>
                <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                  {interactions.length === 0 ? (
                    <p className="text-gray-500 text-center py-8 italic">💭 No hay comentarios aún...</p>
                  ) : (
                    interactions.map((interaction) => (
                      <div key={interaction.id} className="bg-gradient-to-br from-amber-50 to-yellow-50 p-4 rounded-lg border-2 border-amber-200">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-800">{interaction.author}</span>
                            <span
                              className={`text-xs px-2 py-1 rounded-full border ${
                                interaction.authorRole === "admin"
                                  ? "bg-amber-100 text-amber-800 border-amber-300"
                                  : interaction.authorRole === "operator"
                                    ? "bg-yellow-100 text-yellow-800 border-yellow-300"
                                    : "bg-red-100 text-red-800 border-red-300"
                              }`}
                            >
                              {interaction.authorRole}
                            </span>
                          </div>
                          {(user.role === "operator" || user.role === "admin") && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  setEditingItem(interaction)
                                  setEditForm({ message: interaction.message })
                                }}
                                className="text-blue-600 hover:text-blue-800 transition"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteInteraction(interaction.id)}
                                className="text-red-600 hover:text-red-800 transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                        {editingItem?.id === interaction.id ? (
                          <div className="space-y-2">
                            <textarea
                              value={editForm.message}
                              onChange={(e) => setEditForm({ ...editForm, message: e.target.value })}
                              className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-gray-900"
                              rows={3}
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={handleEditInteraction}
                                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm font-semibold transition shadow-lg"
                              >
                                Guardar
                              </button>
                              <button
                                onClick={() => {
                                  setEditingItem(null)
                                  setEditForm({})
                                }}
                                className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 text-sm font-semibold transition"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <p className="text-gray-700">{interaction.message}</p>
                            <p className="text-xs text-gray-500 mt-2">{formatDate(interaction.created_at)}</p>
                          </>
                        )}
                      </div>
                    ))
                  )}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Escribe un comentario..."
                    className="flex-1 px-4 py-2 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-gray-900"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className={`${theme.button} text-white px-6 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-semibold shadow-lg`}
                  >
                    <Send className="w-4 h-4" />
                    Enviar
                  </button>
                </div>
              </div>
            </div>
          ) : currentView === "new-ticket" ? (
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">🎬 Solicitar Nuevo Ticket</h2>
              <CinemaTicket role={user.role}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">🎭 Título</label>
                    <input
                      type="text"
                      value={newTicket.title}
                      onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-gray-900 shadow-sm"
                      placeholder="Ej: Problema con el audio en la Sala 3"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">
                      📝 Descripción
                    </label>
                    <textarea
                      value={newTicket.description}
                      onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-gray-900 shadow-sm"
                      rows={4}
                      placeholder="Describe el problema o solicitud en detalle..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">
                      🎪 Categoría
                    </label>
                    <select
                      value={newTicket.ticket_type}
                      onChange={(e) => setNewTicket({ ...newTicket, ticket_type: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-gray-900 font-semibold shadow-sm"
                    >
                      <option value="peliculas">🎬 Películas</option>
                      <option value="series">📺 Series</option>
                      <option value="estrenos">⭐ Estrenos</option>
                      <option value="eventos">📅 Eventos</option>
                    </select>
                  </div>
                  <button
                    onClick={handleCreateTicket}
                    className={`w-full ${theme.button} text-white py-3 rounded-lg transition flex items-center justify-center gap-2 font-bold uppercase tracking-wide text-lg shadow-lg animate-pulseGlow`}
                  >
                    <Plus className="w-5 h-5" />
                    🎟️ Crear Ticket
                  </button>
                </div>
              </CinemaTicket>
            </div>
          ) : currentView === "my-tickets" ? (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  🎫 {user.role === "admin" ? "Mis Tickets (Admin)" : "Mis Tickets"}
                </h2>
                {myTickets.length > 0 && (
                  <div className="bg-gradient-to-br from-amber-100 to-yellow-100 border-2 border-amber-400 rounded-lg px-4 py-2 shadow-lg">
                    <p className="text-amber-800 font-bold">
                      Total: <span className="text-xl">{myTickets.length}</span> tickets
                    </p>
                  </div>
                )}
              </div>
              {myTickets.length === 0 ? (
                <div className="text-center py-12">
                  <Popcorn className="w-16 h-16 text-amber-400 mx-auto mb-4 cinema-glow" />
                  <p className="text-gray-600 text-lg font-semibold">Aún no tienes tickets</p>
                  <p className="text-gray-500 text-sm mt-2">Obtén un ticket de la cartelera para comenzar</p>
                  <button
                    onClick={() => setCurrentView("tickets")}
                    className={`mt-4 ${theme.button} text-white px-6 py-2 rounded-lg transition flex items-center gap-2 mx-auto font-semibold shadow-lg animate-pulseGlow`}
                  >
                    <Ticket className="w-4 h-4" />
                    Ver Cartelera
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myTickets.map((ticket) => (
                    <CinemaTicket
                      key={ticket.id}
                      role={user.role}
                      className="cursor-pointer hover:scale-105 transition-transform"
                    >
                      <div
                        onClick={() => {
                          setSelectedTicket(ticket)
                          loadInteractions(ticket.id)
                        }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            {getTicketIcon(ticket.ticket_type)}
                            <div>
                              <h3 className="font-bold text-gray-800">{ticket.title}</h3>
                              <p className="text-xs text-gray-600 uppercase tracking-wide">{ticket.ticket_type}</p>
                            </div>
                          </div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                              ticket.status === "open"
                                ? "bg-green-100 text-green-800 border border-green-300"
                                : "bg-gray-100 text-gray-800 border border-gray-300"
                            }`}
                          >
                            {ticket.status === "open" ? "Activo" : "Cerrado"}
                          </span>
                        </div>
                        <p className="text-gray-700 text-sm mb-3 line-clamp-2">{ticket.description}</p>
                        <div className="text-xs text-gray-600 border-t border-dashed border-amber-300 pt-2">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatDate(ticket.created_at)}
                            </span>
                            {ticket.source_ticket_id && (
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-semibold border border-blue-300">
                                Obtenido
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CinemaTicket>
                  ))}
                </div>
              )}
            </div>
          ) : currentView === "users" && user.role === "admin" ? (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">👥 Gestión de Usuarios</h2>
                  <p className="text-gray-600 text-sm mt-1">Visualiza información de usuarios (solo lectura)</p>
                </div>
                <div className="bg-gradient-to-br from-amber-100 to-yellow-100 border-2 border-amber-400 rounded-lg px-4 py-2 shadow-lg">
                  <p className="text-amber-800 font-bold">
                    Total: <span className="text-xl">{users.length}</span> usuarios
                  </p>
                </div>
              </div>
              {users.length === 0 ? (
                <div className="text-center py-12">
                  <User className="w-16 h-16 text-amber-400 mx-auto mb-4 cinema-glow" />
                  <p className="text-gray-600 text-lg">No hay usuarios registrados</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {users.map((u) => (
                    <CinemaTicket key={u.id} role="admin">
                      <div className="space-y-3">
                        {/* User Header */}
                        <div className="flex items-center justify-between pb-3 border-b-2 border-dashed border-amber-300">
                          <div className="flex items-center gap-2">
                            <UserCircle className="w-8 h-8 text-amber-600" />
                            <div>
                              <h3 className="font-bold text-gray-800 text-sm">Usuario</h3>
                              <span
                                className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase border inline-flex items-center gap-1 ${
                                  u.role === "admin"
                                    ? "bg-amber-100 text-amber-800 border-amber-400"
                                    : u.role === "operator"
                                      ? "bg-yellow-100 text-yellow-800 border-yellow-400"
                                      : "bg-red-100 text-red-800 border-red-400"
                                }`}
                              >
                                {u.role === "admin" ? (
                                  <>
                                    <Crown className="w-3 h-3" /> Admin
                                  </>
                                ) : u.role === "operator" ? (
                                  <>
                                    <Clapperboard className="w-3 h-3" /> Operador
                                  </>
                                ) : (
                                  <>
                                    <Film className="w-3 h-3" /> Usuario
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                          <Eye className="w-5 h-5 text-amber-600" />
                        </div>

                        {/* User Details */}
                        <div className="space-y-2">
                          <div>
                            <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">📧 Email</label>
                            <p className="text-gray-800 font-medium break-all">{u.email}</p>
                          </div>

                          <div>
                            <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">🔑 UID</label>
                            <p className="text-gray-700 text-sm font-mono bg-amber-50 px-2 py-1 rounded border border-amber-300 break-all">
                              {u.uid}
                            </p>
                          </div>

                          <div>
                            <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">🎭 Rol</label>
                            <p className="text-gray-800 font-semibold capitalize">{u.role}</p>
                          </div>

                          {u.created_at && (
                            <div>
                              <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                                📅 Fecha de Registro
                              </label>
                              <p className="text-gray-700 text-sm flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatDate(u.created_at)}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t-2 border-dashed border-amber-300">
                          <div className="flex items-center gap-2 text-amber-700 text-xs font-semibold">
                            <Eye className="w-4 h-4" />
                            <span>👁️ Modo solo lectura</span>
                          </div>
                        </div>
                      </div>
                    </CinemaTicket>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="p-6">
              {/* Header con filtros */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">🎬 Cartelera de Eventos</h2>
                <div className="flex items-center gap-4">
                  {/* Filtros */}
                  <div className="relative">
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className="flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-lg border-2 border-amber-300 hover:bg-amber-200 transition font-semibold shadow-lg"
                    >
                      <Filter className="w-4 h-4" />
                      Filtros
                    </button>
                    {showFilters && (
                      <div className="absolute top-full right-0 mt-2 w-48 bg-white border-2 border-amber-300 rounded-lg shadow-xl z-10">
                        <div className="p-4">
                          <h3 className="font-bold text-gray-800 mb-3">Categorías</h3>
                          <div className="space-y-2">
                            <button
                              onClick={() => { setFilterType("all"); setShowFilters(false); }}
                              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                                filterType === "all" ? "bg-amber-100 text-amber-800" : "hover:bg-gray-100"
                              }`}
                            >
                              🎪 Todas
                            </button>
                            <button
                              onClick={() => { setFilterType("peliculas"); setShowFilters(false); }}
                              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                                filterType === "peliculas" ? "bg-amber-100 text-amber-800" : "hover:bg-gray-100"
                              }`}
                            >
                              🎬 Películas
                            </button>
                            <button
                              onClick={() => { setFilterType("series"); setShowFilters(false); }}
                              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                                filterType === "series" ? "bg-amber-100 text-amber-800" : "hover:bg-gray-100"
                              }`}
                            >
                              📺 Series
                            </button>
                            <button
                              onClick={() => { setFilterType("estrenos"); setShowFilters(false); }}
                              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                                filterType === "estrenos" ? "bg-amber-100 text-amber-800" : "hover:bg-gray-100"
                              }`}
                            >
                              ⭐ Estrenos
                            </button>
                            <button
                              onClick={() => { setFilterType("eventos"); setShowFilters(false); }}
                              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                                filterType === "eventos" ? "bg-amber-100 text-amber-800" : "hover:bg-gray-100"
                              }`}
                            >
                              📅 Eventos
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  {(user.role === "operator" || user.role === "admin") && (
                    <button
                      onClick={() => {
                        setNewTicket({ title: "", description: "", ticket_type: "peliculas" })
                        setCurrentView("new-ticket")
                      }}
                      className={`${theme.button} text-white px-4 py-2 rounded-lg transition flex items-center gap-2 font-semibold shadow-lg animate-pulseGlow`}
                    >
                      <Plus className="w-4 h-4" />
                      Crear Ticket
                    </button>
                  )}
                </div>
              </div>
              
              {filteredTickets.length === 0 ? (
                <div className="text-center py-12">
                  <Theater className="w-16 h-16 text-amber-400 mx-auto mb-4 cinema-glow" />
                  <p className="text-gray-600 text-lg">No hay tickets disponibles</p>
                  {filterType !== "all" && (
                    <button
                      onClick={() => setFilterType("all")}
                      className="mt-4 text-amber-600 hover:text-amber-700 font-semibold"
                    >
                      Ver todas las categorías
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTickets.map((ticket) => (
                    <CinemaTicket key={ticket.id} role={user.role}>
                      {editingItem?.id === ticket.id ? (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">
                              🎭 Título
                            </label>
                            <input
                              type="text"
                              value={editForm.title}
                              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                              className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-gray-900"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">
                              📝 Descripción
                            </label>
                            <textarea
                              value={editForm.description}
                              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                              className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-gray-900"
                              rows={3}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-wide">
                              🎪 Categoría
                            </label>
                            <select
                              value={editForm.ticket_type}
                              onChange={(e) => setEditForm({ ...editForm, ticket_type: e.target.value })}
                              className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-gray-900 font-semibold"
                            >
                              <option value="peliculas">🎬 Películas</option>
                              <option value="series">📺 Series</option>
                              <option value="estrenos">⭐ Estrenos</option>
                              <option value="eventos">📅 Eventos</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                              🔄 Disponibilidad
                            </label>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() =>
                                  setEditForm({
                                    ...editForm,
                                    status: editForm.status === "open" ? "closed" : "open",
                                  })
                                }
                                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                                  editForm.status === "open" ? "bg-green-600" : "bg-gray-400"
                                }`}
                              >
                                <span
                                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                                    editForm.status === "open" ? "translate-x-7" : "translate-x-1"
                                  }`}
                                />
                              </button>
                              <span
                                className={`text-sm font-bold ${
                                  editForm.status === "open" ? "text-green-700" : "text-gray-700"
                                }`}
                              >
                                {editForm.status === "open" ? "Disponible" : "No disponible"}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2 pt-2">
                            <button
                              onClick={handleEditTicket}
                              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold transition shadow-lg"
                            >
                              Guardar
                            </button>
                            <button
                              onClick={() => {
                                setEditingItem(null)
                                setEditForm({})
                              }}
                              className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 text-sm font-semibold transition"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                              {getTicketIcon(ticket.ticket_type)}
                              <div>
                                <h3 className="font-bold text-gray-800">{ticket.title}</h3>
                                <p className="text-xs text-gray-600 uppercase tracking-wide">{ticket.ticket_type}</p>
                              </div>
                            </div>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                                ticket.status === "open"
                                  ? "bg-green-100 text-green-800 border border-green-300"
                                  : "bg-gray-100 text-gray-800 border border-gray-300"
                              }`}
                            >
                              {ticket.status === "open" ? "Disponible" : "No disponible"}
                            </span>
                          </div>
                          <p className="text-gray-700 text-sm mb-3 line-clamp-2">{ticket.description}</p>
                          <div className="text-xs text-gray-600 border-t border-dashed border-amber-300 pt-2 mb-3">
                            <div className="flex items-center gap-1 mb-1">
                              <User className="w-3 h-3" />
                              {ticket.created_by_email}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatDate(ticket.created_at)}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {(user.role === "user" || user.role === "admin") && (
                              <button
                                onClick={() => setPurchaseFormTicket(ticket)}
                                className={`flex-1 ${theme.button} text-white px-4 py-2 rounded-lg transition flex items-center justify-center gap-2 font-semibold shadow-lg animate-pulseGlow`}
                              >
                                <ShoppingCart className="w-4 h-4" />
                                Obtener
                              </button>
                            )}
                            {(user.role === "operator" || user.role === "admin") && (
                              <>
                                <button
                                  onClick={() => {
                                    setSelectedTicket(ticket)
                                    loadInteractions(ticket.id)
                                  }}
                                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition flex items-center justify-center gap-2 font-semibold shadow-lg"
                                >
                                  <MessageSquare className="w-4 h-4" />
                                  Ver
                                </button>
                                <button
                                  onClick={() => {
                                    setEditingItem(ticket)
                                    setEditForm({
                                      title: ticket.title,
                                      description: ticket.description,
                                      ticket_type: ticket.ticket_type,
                                      status: ticket.status,
                                    })
                                  }}
                                  className="bg-amber-600 text-white px-3 py-2 rounded-lg hover:bg-amber-700 transition shadow-lg"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                {user.role === "admin" && (
                                  <button
                                    onClick={() => handleDeleteTicket(ticket.id)}
                                    className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition shadow-lg"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </>
                      )}
                    </CinemaTicket>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal para obtener ticket */}
      {purchaseFormTicket && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-amber-50 to-red-50 rounded-2xl p-6 max-w-md w-full shadow-2xl border-2 border-amber-400">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">🎟️ Confirmar Obtención de Ticket</h3>
            <CinemaTicket role={user.role}>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  {getTicketIcon(purchaseFormTicket.ticket_type)}
                  <h4 className="font-bold text-lg text-gray-800">{purchaseFormTicket.title}</h4>
                </div>
                <p className="text-gray-700 text-sm mb-2">{purchaseFormTicket.description}</p>
                <p className="text-xs text-gray-600 uppercase tracking-wide">{purchaseFormTicket.ticket_type}</p>
              </div>
            </CinemaTicket>
            <div className="flex gap-3 mt-4">
              <button
                onClick={handlePurchaseTicket}
                className={`flex-1 ${theme.button} text-white px-4 py-3 rounded-lg transition font-bold uppercase tracking-wide shadow-lg animate-pulseGlow`}
              >
                🎉 Confirmar
              </button>
              <button
                onClick={() => setPurchaseFormTicket(null)}
                className="flex-1 bg-gray-400 text-white px-4 py-3 rounded-lg hover:bg-gray-500 transition font-bold uppercase tracking-wide shadow-lg"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return <TicketSystem />
}