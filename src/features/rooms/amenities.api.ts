import axios from "@/lib/api/axios";
import type { Amenity } from "./rooms.types";

const amenityApi = {
  // Public: danh mục tiện nghi
  list: () => axios.get<Amenity[], Amenity[]>("/amenities"),
};

export default amenityApi;
