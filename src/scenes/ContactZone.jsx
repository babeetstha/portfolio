import { useState } from 'react'
import { Text, RoundedBox, Float, Html } from '@react-three/drei'

export default function ContactZone() {
  return (
    <group position={[0, 0, 0]}>
      <pointLight position={[0, 5, 0]} color="#a855f7" intensity={2} distance={20} />

      <Float speed={2} floatIntensity={0.5}>
        <Text
          position={[0, 10, 0]}
          fontSize={1.2}
          color="#a855f7"
          anchorX="center"
        >
          ◆ CONTACT ZONE ◆
        </Text>
      </Float>

      <Float speed={1} floatIntensity={0.2}>
        <group position={[0, 4, 0]}>
          <RoundedBox args={[12, 8, 0.2]} radius={0.15}>
            <meshStandardMaterial color="#050510" emissive="#a855f7" emissiveIntensity={0.05} />
          </RoundedBox>

          <RoundedBox args={[12, 0.8, 0.22]} radius={0.1} position={[0, 3.6, 0]}>
            <meshStandardMaterial color="#1a0030" emissive="#a855f7" emissiveIntensity={0.1} />
          </RoundedBox>

          <Text position={[-4, 3.6, 0.12]} fontSize={0.22} color="#a855f7" anchorX="left">
            terminal@babit-portfolio
          </Text>

          <Text position={[-5, 2.8, 0.12]} fontSize={0.2} color="#00ff88" anchorX="left">
            $ whoami
          </Text>
          <Text position={[-5, 2.3, 0.12]} fontSize={0.18} color="#94a3b8" anchorX="left">
            Babit Shrestha - Software Engineer
          </Text>

          <Text position={[-5, 1.7, 0.12]} fontSize={0.2} color="#00ff88" anchorX="left">
            $ contact --info
          </Text>
          <Text position={[-5, 1.2, 0.12]} fontSize={0.18} color="#94a3b8" anchorX="left">
            babit.shrestha@example.com
          </Text>
          <Text position={[-5, 0.8, 0.12]} fontSize={0.18} color="#94a3b8" anchorX="left">
            Kathmandu, Nepal
          </Text>

          <Text position={[-5, -0.2, 0.12]} fontSize={0.2} color="#00ff88" anchorX="left">
            $ connect --social
          </Text>
          <Text position={[-5, -0.65, 0.12]} fontSize={0.18} color="#0ea5e9" anchorX="left">
            github.com/babeetstha
          </Text>
          <Text position={[-5, -1.05, 0.12]} fontSize={0.18} color="#0ea5e9" anchorX="left">
            linkedin.com/in/babitstha
          </Text>

          <Html center position={[3.5, -2.5, 0.15]}>
            <ContactForm />
          </Html>
        </group>
      </Float>
    </group>
  )
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="bg-black/90 border border-purple-500/50 rounded-lg p-4 w-64 backdrop-blur-sm">
      <h3 className="text-purple-400 font-mono text-sm mb-3">$ send_message</h3>
      {submitted ? (
        <div className="text-green-400 font-mono text-sm animate-pulse">
          Message transmitted successfully! ✓
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-black/50 border border-purple-700/50 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-purple-500 placeholder-gray-600"
          />
          <input
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-black/50 border border-purple-700/50 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-purple-500 placeholder-gray-600"
          />
          <textarea
            placeholder="Your message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-black/50 border border-purple-700/50 rounded px-3 py-1.5 text-white text-xs focus:outline-none focus:border-purple-500 placeholder-gray-600 resize-none h-16"
          />
          <button
            type="submit"
            className="w-full bg-purple-700/50 hover:bg-purple-600/70 text-white text-xs font-mono py-1.5 rounded transition-colors border border-purple-500/50"
          >
            TRANSMIT
          </button>
        </form>
      )}
    </div>
  )
}
