interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASS: Record<NonNullable<LogoProps['size']>, string> = {
  sm: 'w-[152px] sm:w-[172px]',
  md: 'w-[168px] sm:w-[196px]',
  lg: 'w-[200px] sm:w-[224px]',
};

export default function Logo({ variant = 'dark', size = 'md' }: LogoProps) {
  return (
    <a
      href="#home"
      aria-label="EXIMITY LOGISTICS — Back to top"
      className={`group inline-flex items-center transition-transform duration-300 hover:scale-[1.01] ${
        variant === 'light' ? 'rounded-lg bg-white px-2.5 py-1.5 shadow-sm' : ''
      }`}
    >
      <img
        src="/Eximity_Logistics_Logo.jpg"
        alt="EXIMITY LOGISTICS"
        className={`h-auto ${SIZE_CLASS[size]} object-contain`}
      />
    </a>
  );
}
