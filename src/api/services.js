import { getMappedUsers } from "../helpers/getMappedUsers";
import { ENDPOINTS } from "./constants";

export class GithubService {
  async searchUsers({ query }) {
    try {
      const response = await fetch(`${ENDPOINTS.GITHUB.SEARCH_USERS}?q=${query}`);

      const data = await response.json();

      return getMappedUsers({
        arr: data.items,
        service: "github",
        limit: 5,
      });
    } catch {
      return [];
    }
  }

  async getUserDetail({ username }) {
    try {
      const response = await fetch(`${ENDPOINTS.GITHUB.GET_USER_BY_NAME}${username}`);

      const user = await response.json();

      return user;
    } catch (error) {
      return null;
    }
  }
}

export class GitlabService {
  constructor() {
    this.headers = {
      "PRIVATE-TOKEN": process.env.REACT_APP_GITLAB_TOKEN,
    };
  }

  async searchUsers({ query }) {
    try {
      const response = await fetch(`${ENDPOINTS.GITLAB.SEARCH_USERS}=${query}`, {
        headers: this.headers,
      });

      return getMappedUsers({ arr: await response.json(), service: "gitlab", limit: 5 });
    } catch {
      return [];
    }
  }

  async getUserDetail({ username }) {
    try {
      const response = await fetch(`${ENDPOINTS.GITLAB.GET_USER_BY_NAME}${username}`, {
        headers: this.headers,
      });

      const [user] = await response.json();

      return user;
    } catch (error) {
      return null;
    }
  }
}
