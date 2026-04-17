import { TouchableOpacity, Text } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  className?: string;
}

export default function Button({ title, onPress, className }: ButtonProps) {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      className={`bg-blue-500 p-4 rounded-xl ${className}`}
    >
      <Text className="text-white text-center font-semibold">{title}</Text>
    </TouchableOpacity>
  );
}
