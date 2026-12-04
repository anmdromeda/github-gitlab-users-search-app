import { GithubService, GitlabService } from "../../api/services";
import { usersTypes } from "../types/types";

export const users_SearchByName = (name) => {
  return async (dispatch) => {
    try {
      dispatch(users_StartLoading());

      const [githubUsers, gitlabUsers] = await Promise.all([
        new GithubService().searchUsers({ query: name }),
        new GitlabService().searchUsers({ query: name }),
      ]);

      if (githubUsers.length || gitlabUsers.length) {
        dispatch(users_SaveItems([...githubUsers, ...gitlabUsers]));
      } else {
        dispatch(
          users_SetFetchError(
            `Look's like there is not users by "${name}", please provide a valid name and try to search again.`,
          ),
        );
      }
    } catch (error) {
      dispatch(users_SetFetchError("Oops! an error has ocurred, please check your network connection and try again."));
    } finally {
      dispatch(users_FinishLoading());
    }
  };
};

const users_SaveItems = (users) => ({
  type: usersTypes.SaveUsers,
  payload: users,
});

const users_StartLoading = () => ({ type: usersTypes.StartLoading });

const users_FinishLoading = () => ({ type: usersTypes.FinishLoading });

const users_SetFetchError = (error) => ({
  type: usersTypes.SetFetchError,
  payload: error,
});
