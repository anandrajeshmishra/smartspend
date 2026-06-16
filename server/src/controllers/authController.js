import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body
    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'Email already in use' })

    const user  = await User.create({ name, email, password })
    const token = signToken(user._id)
    res.status(201).json({ user, token })
  } catch (err) { next(err) }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }
    const token = signToken(user._id)
    res.json({ user, token })
  } catch (err) { next(err) }
}

export async function getProfile(req, res) {
  res.json(req.user)
}

export async function updateProfile(req, res, next) {
  try {
    const { name, currency, monthlyBudget } = req.body
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, currency, monthlyBudget },
      { new: true, runValidators: true }
    )
    res.json(user)
  } catch (err) { next(err) }
}
