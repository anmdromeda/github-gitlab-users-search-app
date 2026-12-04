import { GithubService, GitlabService } from "../../api/services";
import { getUserProps } from "../../helpers/getUserProps";
import { userDetailsTypes } from "../types/types";

export const userDetails_fetchUserInfo = (username, service) => {
  const services = {
    github: GithubService,
    gitlab: GitlabService,
  };

  return async (dispatch) => {
    try {
      if (!(service in services)) {
        throw new Error("Service not available");
      }

      dispatch(userDetails_StartLoading());

      const userService = new services[service]();
      const user = await userService.getUserDetail({ username });

      if (user) {
        dispatch(userDetails_SaveUser(getUserProps({ user, service })));
      } else {
        dispatch(userDetails_SetFetchError("User not found, please provide a valid user name."));
      }
    } catch (error) {
      dispatch(
        userDetails_SetFetchError("Oops! an error has ocurred, please check your network connection and try again."),
      );
    } finally {
      dispatch(userDetails_FinishLoading());
    }
  };
};

const userDetails_StartLoading = () => ({
  type: userDetailsTypes.StartLoading,
});

const userDetails_FinishLoading = () => ({
  type: userDetailsTypes.FinishLoading,
});

const userDetails_SetFetchError = (error) => ({
  type: userDetailsTypes.SetFetchError,
  payload: error,
});

const userDetails_SaveUser = (user) => ({
  type: userDetailsTypes.SaveUser,
  payload: user,
});
