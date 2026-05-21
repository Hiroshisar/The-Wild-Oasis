import { useQueryClient, useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { insertCabin as insertCabinApi } from "../../../services/apiCabins";
import { TablesInsert } from "../../../utils/types";

type CabinInsert = TablesInsert<"cabins">;

export function useInsertCabin() {
  const queryClient = useQueryClient();

  const { isLoading: isInserting, mutate: insertCabin } = useMutation({
    mutationFn: (newCabin: CabinInsert) => insertCabinApi(newCabin),
    onSuccess: () => {
      toast.success("New cabin succesfully created");
      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });
    },
    onError: (err: Error) => toast.error(err.message),
  });
  return { isInserting, insertCabin };
}
