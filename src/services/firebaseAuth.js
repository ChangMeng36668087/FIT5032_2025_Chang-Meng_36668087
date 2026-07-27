import { computed, readonly, ref } from 'vue'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { firebaseAuth, firebaseConfigured, firestore } from '@/Firebase/init'

const user = ref(null)
const role = ref(null)
const authReady = ref(!firebaseConfigured)

let observerStarted = false
let readyPromise = null

const requireFirebase = () => {
  if (!firebaseConfigured || !firebaseAuth || !firestore) {
    throw new Error('Firebase is not configured. Add your project values to .env.local.')
  }
}

const readUserRole = async (uid) => {
  const profileSnapshot = await getDoc(doc(firestore, 'users', uid))
  return profileSnapshot.exists() ? (profileSnapshot.data().role ?? null) : null
}

export const initialiseFirebaseAuth = () => {
  if (observerStarted || !firebaseConfigured) {
    return readyPromise ?? Promise.resolve()
  }

  observerStarted = true
  readyPromise = new Promise((resolve) => {
    let firstResult = true

    onAuthStateChanged(firebaseAuth, async (nextUser) => {
      user.value = nextUser
      role.value = nextUser ? await readUserRole(nextUser.uid) : null

      console.info('[Lab 7] Firebase auth state:', {
        currentUser: nextUser
          ? { uid: nextUser.uid, email: nextUser.email, role: role.value }
          : null
      })

      authReady.value = true
      if (firstResult) {
        firstResult = false
        resolve()
      }
    })
  })

  return readyPromise
}

export const waitForFirebaseAuth = async () => {
  if (!observerStarted) initialiseFirebaseAuth()
  await (readyPromise ?? Promise.resolve())
}

export const registerFirebaseUser = async ({ displayName, email, password, selectedRole }) => {
  requireFirebase()

  const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password)
  await updateProfile(credential.user, { displayName })
  await setDoc(doc(firestore, 'users', credential.user.uid), {
    displayName,
    email,
    role: selectedRole,
    createdAt: serverTimestamp()
  })

  user.value = credential.user
  role.value = selectedRole

  console.info('[Lab 7] Firebase registration successful:', {
    uid: credential.user.uid,
    email: credential.user.email,
    role: selectedRole
  })

  // Firebase signs a newly registered user in automatically. Sign out so the
  // student can demonstrate the separate login activity required by the lab.
  await signOut(firebaseAuth)
  user.value = null
  role.value = null

  return credential.user
}

export const signInFirebaseUser = async (email, password) => {
  requireFirebase()

  const credential = await signInWithEmailAndPassword(firebaseAuth, email, password)
  const savedRole = (await readUserRole(credential.user.uid)) ?? 'reader'

  user.value = credential.user
  role.value = savedRole

  console.info('[Lab 7] Firebase login successful. Current user:', {
    uid: credential.user.uid,
    email: credential.user.email,
    role: savedRole
  })

  return { user: credential.user, role: savedRole }
}

export const signOutFirebaseUser = async () => {
  requireFirebase()
  await signOut(firebaseAuth)
  user.value = null
  role.value = null
  console.info('[Lab 7] Current user after logout:', firebaseAuth.currentUser)
}

export const firebaseErrorMessage = (error) => {
  const messages = {
    'auth/email-already-in-use': 'An account already exists for this email address.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/weak-password': 'Password must contain at least 6 characters.',
    'auth/invalid-credential': 'The email address or password is incorrect.',
    'auth/user-disabled': 'This Firebase account has been disabled.',
    'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
    'permission-denied': 'Firestore denied access. Check the users collection security rules.'
  }

  return messages[error?.code] ?? error?.message ?? 'Firebase could not complete the request.'
}

export const currentFirebaseUser = readonly(user)
export const currentUserRole = readonly(role)
export const firebaseAuthReady = readonly(authReady)
export const isFirebaseAuthenticated = computed(() => Boolean(user.value))
