npm install @reown/appkit @reown/appkit-adapter-wagmi wagmi viem @tanstack/react-queryimport { redirect } from 'next/navigation';

export default function Home() {
  redirect('/dashboard');
}
