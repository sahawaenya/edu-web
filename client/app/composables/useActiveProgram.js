import { ref } from "vue";

const activeProgramId = ref("tjkt");

export const useActiveProgram = () => {
  const setActiveProgram = (id) => {
    activeProgramId.value = id;
  };

  return {
    activeProgramId,
    setActiveProgram,
  };
};
