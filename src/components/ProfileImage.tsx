interface ProfileImageProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ProfileImage({ name, size = 'lg' }: ProfileImageProps) {
  const sizeClasses = {
    sm: 'w-16 h-16 text-lg',
    md: 'w-24 h-24 text-2xl',
    lg: 'w-32 h-32 text-4xl'
  };

  return (
    <div className={`${sizeClasses[size]} mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center`}>
      <span className="font-bold text-white">
        {name.charAt(0).toUpperCase()}
      </span>
    </div>
  );
}

