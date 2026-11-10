import { FastifyRequest } from "fastify";
import { getProfile, getRanking } from "../services/userService.js";

export function meController(request: FastifyRequest) {
  return getProfile(request.user.id);
}

export function rankingController() {
  return getRanking();
}
