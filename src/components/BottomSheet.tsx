import type { ReactNode } from "react";
import { Modal, Pressable, View } from "react-native";

type Props = {
  visible: boolean;
  onClose?: () => void;
  children: ReactNode;
};

export function BottomSheet({ visible, onClose, children }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/40" onPress={onClose} />
      <View className="rounded-t-[32px] bg-white px-6 pb-10 pt-4">
        <View className="mb-6 h-1 w-10 self-center rounded-full bg-line" />
        {children}
      </View>
    </Modal>
  );
}