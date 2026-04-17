import { TextInput, View, Text } from 'react-native';

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  className?: string;
}

export default function Input({ label, placeholder, value, onChangeText, className }: InputProps) {
  return (
    <View className={`mb-4 ${className}`}>
      {label && <Text className="mb-2 text-gray-700">{label}</Text>}
      <TextInput
        className="border border-gray-300 p-3 rounded-lg"
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}
