import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  getDocs, getDoc, orderBy, query, serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase'

const COLLECTION = 'recipes'

export async function saveRecipe(recipe) {
  const data = {
    ...recipe,
    updatedAt: serverTimestamp(),
  }
  if (recipe.id) {
    const ref = doc(db, COLLECTION, recipe.id)
    await updateDoc(ref, data)
    return recipe.id
  } else {
    data.createdAt = serverTimestamp()
    const ref = await addDoc(collection(db, COLLECTION), data)
    return ref.id
  }
}

export async function getRecipes() {
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function getRecipe(id) {
  const snap = await getDoc(doc(db, COLLECTION, id))
  if (!snap.exists()) throw new Error('Recipe not found')
  return { id: snap.id, ...snap.data() }
}

export async function deleteRecipe(id) {
  await deleteDoc(doc(db, COLLECTION, id))
}
