import { ref } from "vue";

const activeProgramId = ref("pai");

export const useActiveProgram = () => {
  const setActiveProgram = (id) => {
    activeProgramId.value = id;
  };

  return {
    activeProgramId,
    setActiveProgram,
  };
};
