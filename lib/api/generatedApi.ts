import { emptySplitApi as api } from "./emptyApi";
const injectedRtkApi = api.injectEndpoints({
  endpoints: (build) => ({
    getThread: build.query<GetThreadApiResponse, GetThreadApiArg>({
      query: (queryArg) => ({ url: `/api/forum/threads/${queryArg.threadId}` }),
    }),
    updateOwnThread: build.mutation<
      UpdateOwnThreadApiResponse,
      UpdateOwnThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/threads/${queryArg.threadId}`,
        method: "PUT",
        body: queryArg.updateOwnThreadRequest,
      }),
    }),
    softOwnDeleteThread: build.mutation<
      SoftOwnDeleteThreadApiResponse,
      SoftOwnDeleteThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/threads/${queryArg.threadId}`,
        method: "DELETE",
      }),
    }),
    getPost: build.query<GetPostApiResponse, GetPostApiArg>({
      query: (queryArg) => ({ url: `/api/forum/posts/${queryArg.postId}` }),
    }),
    updateOwnPost: build.mutation<
      UpdateOwnPostApiResponse,
      UpdateOwnPostApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/posts/${queryArg.postId}`,
        method: "PUT",
        body: queryArg.updatePostRequest,
      }),
    }),
    deleteOwnPost: build.mutation<
      DeleteOwnPostApiResponse,
      DeleteOwnPostApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/posts/${queryArg.postId}`,
        method: "DELETE",
      }),
    }),
    updateTag: build.mutation<UpdateTagApiResponse, UpdateTagApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/forum/tags/${queryArg.tagId}`,
        method: "PUT",
        body: queryArg.categoryTagRequest,
      }),
    }),
    updateCategory: build.mutation<
      UpdateCategoryApiResponse,
      UpdateCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/categories/${queryArg.categoryId}`,
        method: "PUT",
        body: queryArg.updateCategoryRequest,
      }),
    }),
    softDeleteCategory: build.mutation<
      SoftDeleteCategoryApiResponse,
      SoftDeleteCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/categories/${queryArg.categoryId}`,
        method: "DELETE",
      }),
    }),
    reactivateCategory: build.mutation<
      ReactivateCategoryApiResponse,
      ReactivateCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/categories/${queryArg.categoryId}/reactivate`,
        method: "PUT",
      }),
    }),
    watchThread: build.mutation<WatchThreadApiResponse, WatchThreadApiArg>({
      query: (queryArg) => ({
        url: `/api/users/watch-threads/${queryArg.threadId}`,
        method: "POST",
      }),
    }),
    unwatchThread: build.mutation<
      UnwatchThreadApiResponse,
      UnwatchThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/watch-threads/${queryArg.threadId}`,
        method: "DELETE",
      }),
    }),
    resetPassword: build.mutation<
      ResetPasswordApiResponse,
      ResetPasswordApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/reset-password`,
        method: "POST",
        body: queryArg.resetPasswordRequest,
      }),
    }),
    registerUser: build.mutation<RegisterUserApiResponse, RegisterUserApiArg>({
      query: (queryArg) => ({
        url: `/api/users/register`,
        method: "POST",
        body: queryArg.registerUserRequest,
      }),
    }),
    reactivateAccount: build.mutation<
      ReactivateAccountApiResponse,
      ReactivateAccountApiArg
    >({
      query: () => ({ url: `/api/users/reactivate`, method: "POST" }),
    }),
    addFocusCategory: build.mutation<
      AddFocusCategoryApiResponse,
      AddFocusCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/focus-categories/${queryArg.categoryId}`,
        method: "POST",
      }),
    }),
    removeFocusCategory: build.mutation<
      RemoveFocusCategoryApiResponse,
      RemoveFocusCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/focus-categories/${queryArg.categoryId}`,
        method: "DELETE",
      }),
    }),
    requestConnection: build.mutation<
      RequestConnectionApiResponse,
      RequestConnectionApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/connections/${queryArg.userId}/request`,
        method: "POST",
      }),
    }),
    acceptConnection: build.mutation<
      AcceptConnectionApiResponse,
      AcceptConnectionApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/connections/requests/${queryArg.requesterId}/accept`,
        method: "POST",
      }),
    }),
    getMyBookmarks: build.query<
      GetMyBookmarksApiResponse,
      GetMyBookmarksApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/bookmarks`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          category_id: queryArg.categoryId,
          creator_id: queryArg.creatorId,
          thread_type: queryArg.threadType,
          thread_status: queryArg.threadStatus,
          has_content_warning: queryArg.hasContentWarning,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    addBookmark: build.mutation<AddBookmarkApiResponse, AddBookmarkApiArg>({
      query: (queryArg) => ({
        url: `/api/users/bookmarks`,
        method: "POST",
        body: queryArg.bookmarkRequest,
      }),
    }),
    warnUser: build.mutation<WarnUserApiResponse, WarnUserApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/users/${queryArg.userId}/warn`,
        method: "POST",
        body: queryArg.warnUserRequest,
      }),
    }),
    muteUser: build.mutation<MuteUserApiResponse, MuteUserApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/users/${queryArg.userId}/mute`,
        method: "POST",
        body: queryArg.muteUserRequest,
      }),
    }),
    splitThread: build.mutation<SplitThreadApiResponse, SplitThreadApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/split`,
        method: "POST",
        body: queryArg.splitThreadRequest,
      }),
    }),
    mergeThreads: build.mutation<MergeThreadsApiResponse, MergeThreadsApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/merge`,
        method: "POST",
        body: queryArg.mergeThreadRequest,
      }),
    }),
    restorePost: build.mutation<RestorePostApiResponse, RestorePostApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/posts/${queryArg.postId}/restore`,
        method: "POST",
      }),
    }),
    getAllThreads: build.query<GetAllThreadsApiResponse, GetAllThreadsApiArg>({
      query: (queryArg) => ({
        url: `/api/forum/threads`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          category_id: queryArg.categoryId,
          creator_id: queryArg.creatorId,
          thread_type: queryArg.threadType,
          thread_status: queryArg.threadStatus,
          is_deleted: queryArg.isDeleted,
          is_featured: queryArg.isFeatured,
          has_content_warning: queryArg.hasContentWarning,
          is_bookmarked: queryArg.isBookmarked,
          is_watched: queryArg.isWatched,
          category_tag_id: queryArg.categoryTagId,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    createThread: build.mutation<CreateThreadApiResponse, CreateThreadApiArg>({
      query: (queryArg) => ({
        url: `/api/forum/threads`,
        method: "POST",
        body: queryArg.createThreadRequest,
      }),
    }),
    setBestAnswerAsOriginalPoster: build.mutation<
      SetBestAnswerAsOriginalPosterApiResponse,
      SetBestAnswerAsOriginalPosterApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/threads/${queryArg.threadId}/best-answer/${queryArg.postId}`,
        method: "POST",
      }),
    }),
    getAllPosts: build.query<GetAllPostsApiResponse, GetAllPostsApiArg>({
      query: (queryArg) => ({
        url: `/api/forum/posts`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          thread_id: queryArg.threadId,
          author_id: queryArg.authorId,
          parent_post_id: queryArg.parentPostId,
          post_type: queryArg.postType,
          has_content_warning: queryArg.hasContentWarning,
          is_deleted: queryArg.isDeleted,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    createPost: build.mutation<CreatePostApiResponse, CreatePostApiArg>({
      query: (queryArg) => ({
        url: `/api/forum/posts`,
        method: "POST",
        body: queryArg.createPostRequest,
      }),
    }),
    getPostReactions: build.query<
      GetPostReactionsApiResponse,
      GetPostReactionsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/posts/${queryArg.postId}/reactions`,
      }),
    }),
    addPostReactions: build.mutation<
      AddPostReactionsApiResponse,
      AddPostReactionsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/posts/${queryArg.postId}/reactions`,
        method: "POST",
        body: queryArg.addReactionRequest,
      }),
    }),
    removePostReaction: build.mutation<
      RemovePostReactionApiResponse,
      RemovePostReactionApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/posts/${queryArg.postId}/reactions`,
        method: "DELETE",
      }),
    }),
    createUserReport: build.mutation<
      CreateUserReportApiResponse,
      CreateUserReportApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/content-reports/users`,
        method: "POST",
        body: queryArg.createUserReportRequest,
      }),
    }),
    createThreadReport: build.mutation<
      CreateThreadReportApiResponse,
      CreateThreadReportApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/content-reports/threads`,
        method: "POST",
        body: queryArg.createThreadReportRequest,
      }),
    }),
    createPostReport: build.mutation<
      CreatePostReportApiResponse,
      CreatePostReportApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/content-reports/posts`,
        method: "POST",
        body: queryArg.createPostReportRequest,
      }),
    }),
    verify: build.mutation<VerifyApiResponse, VerifyApiArg>({
      query: (queryArg) => ({
        url: `/api/auth/verify`,
        method: "POST",
        body: queryArg.verificationRequest,
      }),
    }),
    requestNewVerificationLink: build.mutation<
      RequestNewVerificationLinkApiResponse,
      RequestNewVerificationLinkApiArg
    >({
      query: (queryArg) => ({
        url: `/api/auth/request-link`,
        method: "POST",
        body: queryArg.requestNewVerificationLinkRequest,
      }),
    }),
    refresh: build.mutation<RefreshApiResponse, RefreshApiArg>({
      query: () => ({ url: `/api/auth/refresh`, method: "POST" }),
    }),
    verifyMfa: build.mutation<VerifyMfaApiResponse, VerifyMfaApiArg>({
      query: (queryArg) => ({
        url: `/api/auth/mfa/verify`,
        method: "POST",
        body: queryArg.mfaVerifyRequest,
      }),
    }),
    recoverWithBackupCode: build.mutation<
      RecoverWithBackupCodeApiResponse,
      RecoverWithBackupCodeApiArg
    >({
      query: (queryArg) => ({
        url: `/api/auth/mfa/recovery`,
        method: "POST",
        body: queryArg.mfaRecoveryRequest,
      }),
    }),
    logoutUser: build.mutation<LogoutUserApiResponse, LogoutUserApiArg>({
      query: () => ({ url: `/api/auth/logout`, method: "POST" }),
    }),
    login: build.mutation<LoginApiResponse, LoginApiArg>({
      query: (queryArg) => ({
        url: `/api/auth/login`,
        method: "POST",
        body: queryArg.loginRequest,
      }),
    }),
    initiateForgotPassword: build.mutation<
      InitiateForgotPasswordApiResponse,
      InitiateForgotPasswordApiArg
    >({
      query: (queryArg) => ({
        url: `/api/auth/forgot-password/initiate`,
        method: "POST",
        body: queryArg.forgotPasswordInitRequest,
      }),
    }),
    completeForgotPassword: build.mutation<
      CompleteForgotPasswordApiResponse,
      CompleteForgotPasswordApiArg
    >({
      query: (queryArg) => ({
        url: `/api/auth/forgot-password/complete`,
        method: "POST",
        body: queryArg.forgotPasswordRequest,
      }),
    }),
    suspendUser: build.mutation<SuspendUserApiResponse, SuspendUserApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/users/${queryArg.userId}/suspend`,
        method: "POST",
        body: queryArg.suspendUserRequest,
      }),
    }),
    banUser: build.mutation<BanUserApiResponse, BanUserApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/users/${queryArg.userId}/ban`,
        method: "POST",
        body: queryArg.banUserRequest,
      }),
    }),
    administrativeCorrection: build.mutation<
      AdministrativeCorrectionApiResponse,
      AdministrativeCorrectionApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/${queryArg.userId}/administrative-correction`,
        method: "POST",
        body: queryArg.administrativeCorrectionRequest,
      }),
    }),
    purgeExpiredAccounts: build.mutation<
      PurgeExpiredAccountsApiResponse,
      PurgeExpiredAccountsApiArg
    >({
      query: () => ({ url: `/api/admin/users/purge-expired`, method: "POST" }),
    }),
    reissueInvitation: build.mutation<
      ReissueInvitationApiResponse,
      ReissueInvitationApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/pending-invites/${queryArg.userId}/reissue-invite`,
        method: "POST",
        body: queryArg.reissueInvitationRequest,
      }),
    }),
    createUserAsAdmin: build.mutation<
      CreateUserAsAdminApiResponse,
      CreateUserAsAdminApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/create`,
        method: "POST",
        body: queryArg.adminCreateUserRequest,
      }),
    }),
    setupMfa: build.mutation<SetupMfaApiResponse, SetupMfaApiArg>({
      query: () => ({ url: `/api/admin/mfa/setup`, method: "POST" }),
    }),
    confirmMfa: build.mutation<ConfirmMfaApiResponse, ConfirmMfaApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/mfa/confirm`,
        method: "POST",
        body: queryArg.mfaConfirmRequest,
      }),
    }),
    createTag: build.mutation<CreateTagApiResponse, CreateTagApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/forum/tags`,
        method: "POST",
        body: queryArg.categoryTagRequest,
      }),
    }),
    deleteTags: build.mutation<DeleteTagsApiResponse, DeleteTagsApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/forum/tags`,
        method: "DELETE",
        body: queryArg.deleteTagRequest,
      }),
    }),
    assignTagToCategories: build.mutation<
      AssignTagToCategoriesApiResponse,
      AssignTagToCategoriesApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/tags/${queryArg.tagId}/categories/`,
        method: "POST",
        body: queryArg.assignTagToCategories,
      }),
    }),
    createCategory: build.mutation<
      CreateCategoryApiResponse,
      CreateCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/categories`,
        method: "POST",
        body: queryArg.createCategoryRequest,
      }),
    }),
    acknowledgeWarning: build.mutation<
      AcknowledgeWarningApiResponse,
      AcknowledgeWarningApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/warnings/${queryArg.warningId}/acknowledge`,
        method: "PATCH",
      }),
    }),
    softDeleteUser: build.mutation<
      SoftDeleteUserApiResponse,
      SoftDeleteUserApiArg
    >({
      query: () => ({ url: `/api/users/profile`, method: "DELETE" }),
    }),
    updateUserProfile: build.mutation<
      UpdateUserProfileApiResponse,
      UpdateUserProfileApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/profile`,
        method: "PATCH",
        body: queryArg.updateUserProfileRequest,
      }),
    }),
    completeOnboarding: build.mutation<
      CompleteOnboardingApiResponse,
      CompleteOnboardingApiArg
    >({
      query: (queryArg) => ({
        url: `/api/onboarding/complete`,
        method: "PATCH",
        body: queryArg.updateUserProfileRequest,
      }),
    }),
    unmuteUser: build.mutation<UnmuteUserApiResponse, UnmuteUserApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/users/${queryArg.userId}/unmute`,
        method: "PATCH",
        body: queryArg.unMuteUserRequest,
      }),
    }),
    deactivateWarning: build.mutation<
      DeactivateWarningApiResponse,
      DeactivateWarningApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/users/warnings/${queryArg.warningId}/deactivate`,
        method: "PATCH",
      }),
    }),
    unlockThread: build.mutation<UnlockThreadApiResponse, UnlockThreadApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/unlock`,
        method: "PATCH",
      }),
    }),
    unArchiveThread: build.mutation<
      UnArchiveThreadApiResponse,
      UnArchiveThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/unarchive`,
        method: "PATCH",
      }),
    }),
    updateThreadType: build.mutation<
      UpdateThreadTypeApiResponse,
      UpdateThreadTypeApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/type`,
        method: "PATCH",
        body: queryArg.updateThreadTypeRequest,
      }),
    }),
    toggleSticky: build.mutation<ToggleStickyApiResponse, ToggleStickyApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/sticky`,
        method: "PATCH",
        params: {
          sticky: queryArg.sticky,
        },
      }),
    }),
    restoreThread: build.mutation<
      RestoreThreadApiResponse,
      RestoreThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/restore`,
        method: "PATCH",
      }),
    }),
    moveThread: build.mutation<MoveThreadApiResponse, MoveThreadApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/move`,
        method: "PATCH",
        params: {
          categoryId: queryArg.categoryId,
        },
      }),
    }),
    lockThread: build.mutation<LockThreadApiResponse, LockThreadApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/lock`,
        method: "PATCH",
        body: queryArg.lockThreadRequest,
      }),
    }),
    toggleFeatured: build.mutation<
      ToggleFeaturedApiResponse,
      ToggleFeaturedApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/featured`,
        method: "PATCH",
        params: {
          featured: queryArg.featured,
        },
      }),
    }),
    addThreadContentWarning: build.mutation<
      AddThreadContentWarningApiResponse,
      AddThreadContentWarningApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/content-warning`,
        method: "PATCH",
        body: queryArg.addContentWarningRequest,
      }),
    }),
    setBestAnswer: build.mutation<
      SetBestAnswerApiResponse,
      SetBestAnswerApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/best-answer/${queryArg.postId}`,
        method: "PATCH",
      }),
    }),
    archiveThread: build.mutation<
      ArchiveThreadApiResponse,
      ArchiveThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/archive`,
        method: "PATCH",
      }),
    }),
    addContentWarning: build.mutation<
      AddContentWarningApiResponse,
      AddContentWarningApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/posts/${queryArg.postId}/content-warning`,
        method: "PATCH",
        body: queryArg.addContentWarningRequest,
      }),
    }),
    resolveReport: build.mutation<
      ResolveReportApiResponse,
      ResolveReportApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/content-reports/${queryArg.reportId}/resolve`,
        method: "PATCH",
        body: queryArg.resolveReportRequest,
      }),
    }),
    escalateReport: build.mutation<
      EscalateReportApiResponse,
      EscalateReportApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/content-reports/${queryArg.reportId}/esclate`,
        method: "PATCH",
        body: queryArg.escalateReportRequest,
      }),
    }),
    dismissReport: build.mutation<
      DismissReportApiResponse,
      DismissReportApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/content-reports/${queryArg.reportId}/dismiss`,
        method: "PATCH",
        body: queryArg.dismissReportRequest,
      }),
    }),
    updatedReportDetails: build.mutation<
      UpdatedReportDetailsApiResponse,
      UpdatedReportDetailsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/content-reports/${queryArg.reportId}/details`,
        method: "PATCH",
        body: queryArg.updateReportDetailsRequest,
      }),
    }),
    assignReport: build.mutation<AssignReportApiResponse, AssignReportApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/content-reports/${queryArg.reportId}/assign`,
        method: "PATCH",
        params: {
          moderatorId: queryArg.moderatorId,
        },
      }),
    }),
    getUserDetails: build.query<
      GetUserDetailsApiResponse,
      GetUserDetailsApiArg
    >({
      query: (queryArg) => ({ url: `/api/admin/users/${queryArg.userId}` }),
    }),
    updateUserAsAdmin: build.mutation<
      UpdateUserAsAdminApiResponse,
      UpdateUserAsAdminApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/${queryArg.userId}`,
        method: "PATCH",
        body: queryArg.adminUpdateUserRequest,
      }),
    }),
    unsuspendUser: build.mutation<
      UnsuspendUserApiResponse,
      UnsuspendUserApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/${queryArg.userId}/unsuspend`,
        method: "PATCH",
        body: queryArg.unSuspendRequest,
      }),
    }),
    getPendingInviteDetails: build.query<
      GetPendingInviteDetailsApiResponse,
      GetPendingInviteDetailsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/pending-invites/${queryArg.userId}`,
      }),
    }),
    updatePendingInvite: build.mutation<
      UpdatePendingInviteApiResponse,
      UpdatePendingInviteApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/pending-invites/${queryArg.userId}`,
        method: "PATCH",
        body: queryArg.updatePendingAdminInviteRequest,
      }),
    }),
    revokeInvitation: build.mutation<
      RevokeInvitationApiResponse,
      RevokeInvitationApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/pending-invites/${queryArg.userId}/revoke`,
        method: "PATCH",
        body: queryArg.revokeInvitationRequest,
      }),
    }),
    getActiveUsers: build.query<
      GetActiveUsersApiResponse,
      GetActiveUsersApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          current_user_first: queryArg.currentUserFirst,
          is_connected: queryArg.isConnected,
          role: queryArg.role,
          groups: queryArg.groups,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getUser: build.query<GetUserApiResponse, GetUserApiArg>({
      query: (queryArg) => ({ url: `/api/users/${queryArg.userId}` }),
    }),
    getUserWarnings: build.query<
      GetUserWarningsApiResponse,
      GetUserWarningsApiArg
    >({
      query: (queryArg) => ({ url: `/api/users/${queryArg.userId}/warnings` }),
    }),
    getUserActiveWarningCount: build.query<
      GetUserActiveWarningCountApiResponse,
      GetUserActiveWarningCountApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/${queryArg.userId}/warning-count`,
      }),
    }),
    getUserSuspendStatus: build.query<
      GetUserSuspendStatusApiResponse,
      GetUserSuspendStatusApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/${queryArg.userId}/suspend/status`,
      }),
    }),
    getUserMuteStatus: build.query<
      GetUserMuteStatusApiResponse,
      GetUserMuteStatusApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/${queryArg.userId}/mute/status`,
      }),
    }),
    getUserBanStatus: build.query<
      GetUserBanStatusApiResponse,
      GetUserBanStatusApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/${queryArg.userId}/ban/status`,
      }),
    }),
    getWatchThreads: build.query<
      GetWatchThreadsApiResponse,
      GetWatchThreadsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/watch-threads`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          category_id: queryArg.categoryId,
          creator_id: queryArg.creatorId,
          thread_type: queryArg.threadType,
          thread_status: queryArg.threadStatus,
          has_content_warning: queryArg.hasContentWarning,
          is_bookmarked: queryArg.isBookmarked,
          notification_enabled: queryArg.notificationEnabled,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    isWatchingThread: build.query<
      IsWatchingThreadApiResponse,
      IsWatchingThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/watch-threads/${queryArg.threadId}/watched`,
      }),
    }),
    getWatchThreadsCount: build.query<
      GetWatchThreadsCountApiResponse,
      GetWatchThreadsCountApiArg
    >({
      query: () => ({ url: `/api/users/watch-threads/count` }),
    }),
    getMyHistory: build.query<GetMyHistoryApiResponse, GetMyHistoryApiArg>({
      query: (queryArg) => ({
        url: `/api/users/history`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getFocusCategories: build.query<
      GetFocusCategoriesApiResponse,
      GetFocusCategoriesApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/focus-categories`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          notification_enabled: queryArg.notificationEnabled,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    isCategoryFocused: build.query<
      IsCategoryFocusedApiResponse,
      IsCategoryFocusedApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/focus-categories/${queryArg.categoryId}/focused`,
      }),
    }),
    getFocusCategoriesCount: build.query<
      GetFocusCategoriesCountApiResponse,
      GetFocusCategoriesCountApiArg
    >({
      query: () => ({ url: `/api/users/focus-categories/count` }),
    }),
    getMyConnections: build.query<
      GetMyConnectionsApiResponse,
      GetMyConnectionsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/connections`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          notification_enabled: queryArg.notificationEnabled,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    areConnected: build.query<AreConnectedApiResponse, AreConnectedApiArg>({
      query: (queryArg) => ({
        url: `/api/users/connections/${queryArg.userId}/connected`,
      }),
    }),
    getMyPendingRequests: build.query<
      GetMyPendingRequestsApiResponse,
      GetMyPendingRequestsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/connections/pending`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          search: queryArg.search,
          connection_type: queryArg.connectionType,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getPendingRequestsCount: build.query<
      GetPendingRequestsCountApiResponse,
      GetPendingRequestsCountApiArg
    >({
      query: () => ({ url: `/api/users/connections/pending/count` }),
    }),
    getMyConnectionCount: build.query<
      GetMyConnectionCountApiResponse,
      GetMyConnectionCountApiArg
    >({
      query: () => ({ url: `/api/users/connections/count` }),
    }),
    isBookmarked: build.query<IsBookmarkedApiResponse, IsBookmarkedApiArg>({
      query: (queryArg) => ({
        url: `/api/users/bookmarks/${queryArg.threadId}/check`,
      }),
    }),
    getBookmarkCountByUserId: build.query<
      GetBookmarkCountByUserIdApiResponse,
      GetBookmarkCountByUserIdApiArg
    >({
      query: () => ({ url: `/api/users/bookmarks/count` }),
    }),
    getTimezones: build.query<GetTimezonesApiResponse, GetTimezonesApiArg>({
      query: (queryArg) => ({
        url: `/api/timezones`,
        params: {
          format: queryArg.format,
        },
      }),
    }),
    getUserInfo: build.query<GetUserInfoApiResponse, GetUserInfoApiArg>({
      query: () => ({ url: `/api/secure/user-info` }),
    }),
    getAdminContent: build.query<
      GetAdminContentApiResponse,
      GetAdminContentApiArg
    >({
      query: () => ({ url: `/api/secure/admin-only` }),
    }),
    globalSearch: build.query<GlobalSearchApiResponse, GlobalSearchApiArg>({
      query: (queryArg) => ({
        url: `/api/search`,
        params: {
          query: queryArg.query,
          sortBy: queryArg.sortBy,
          page: queryArg.page,
          size: queryArg.size,
        },
      }),
    }),
    moderatorResource: build.query<
      ModeratorResourceApiResponse,
      ModeratorResourceApiArg
    >({
      query: () => ({ url: `/api/resources/moderator` }),
    }),
    memberResource: build.query<
      MemberResourceApiResponse,
      MemberResourceApiArg
    >({
      query: () => ({ url: `/api/resources/member` }),
    }),
    forumTopics: build.query<ForumTopicsApiResponse, ForumTopicsApiArg>({
      query: () => ({ url: `/api/resources/forum/topics` }),
    }),
    adminResource: build.query<AdminResourceApiResponse, AdminResourceApiArg>({
      query: () => ({ url: `/api/resources/admin` }),
    }),
    getOnboardingStatus: build.query<
      GetOnboardingStatusApiResponse,
      GetOnboardingStatusApiArg
    >({
      query: () => ({ url: `/api/onboarding/status` }),
    }),
    getAllReports: build.query<GetAllReportsApiResponse, GetAllReportsApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/content-reports`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          reporter_id: queryArg.reporterId,
          reported_user_id: queryArg.reportedUserId,
          thread_id: queryArg.threadId,
          post_id: queryArg.postId,
          target_type: queryArg.targetType,
          status: queryArg.status,
          category: queryArg.category,
          severity: queryArg.severity,
          assigned_to: queryArg.assignedTo,
          reviewed_by: queryArg.reviewedBy,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getReport: build.query<GetReportApiResponse, GetReportApiArg>({
      query: (queryArg) => ({
        url: `/api/moderator/forum/content-reports/${queryArg.reportId}`,
      }),
    }),
    getUserReportHistory: build.query<
      GetUserReportHistoryApiResponse,
      GetUserReportHistoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/content-reports/users/${queryArg.userId}/history`,
      }),
    }),
    getDismissalReasonTemplates: build.query<
      GetDismissalReasonTemplatesApiResponse,
      GetDismissalReasonTemplatesApiArg
    >({
      query: () => ({
        url: `/api/moderator/forum/content-reports/templates/dismissal-reason`,
      }),
    }),
    getModeratorActionTemplates: build.query<
      GetModeratorActionTemplatesApiResponse,
      GetModeratorActionTemplatesApiArg
    >({
      query: () => ({
        url: `/api/moderator/forum/content-reports/templates/actions`,
      }),
    }),
    getThreadTypes: build.query<
      GetThreadTypesApiResponse,
      GetThreadTypesApiArg
    >({
      query: () => ({ url: `/api/forum/threads/thread_types` }),
    }),
    getThreadStatuses: build.query<
      GetThreadStatusesApiResponse,
      GetThreadStatusesApiArg
    >({
      query: () => ({ url: `/api/forum/threads/thread_statuses` }),
    }),
    getAllTags: build.query<GetAllTagsApiResponse, GetAllTagsApiArg>({
      query: (queryArg) => ({
        url: `/api/forum/tags`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getTagById: build.query<GetTagByIdApiResponse, GetTagByIdApiArg>({
      query: (queryArg) => ({ url: `/api/forum/tags/${queryArg.tagId}` }),
    }),
    getTagsForCategory: build.query<
      GetTagsForCategoryApiResponse,
      GetTagsForCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/tags/categories/${queryArg.categoryId}`,
      }),
    }),
    getTagBySlug: build.query<GetTagBySlugApiResponse, GetTagBySlugApiArg>({
      query: (queryArg) => ({
        url: `/api/forum/tags/by-slug/${queryArg.slug}`,
      }),
    }),
    getReactionDefinitions: build.query<
      GetReactionDefinitionsApiResponse,
      GetReactionDefinitionsApiArg
    >({
      query: () => ({ url: `/api/forum/posts/reaction-definitions` }),
    }),
    getOwnReports: build.query<GetOwnReportsApiResponse, GetOwnReportsApiArg>({
      query: (queryArg) => ({
        url: `/api/forum/content-reports`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          target_type: queryArg.targetType,
          status: queryArg.status,
          category: queryArg.category,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getReport1: build.query<GetReport1ApiResponse, GetReport1ApiArg>({
      query: (queryArg) => ({
        url: `/api/forum/content-reports/${queryArg.reportId}`,
      }),
    }),
    getReportTemplates: build.query<
      GetReportTemplatesApiResponse,
      GetReportTemplatesApiArg
    >({
      query: () => ({ url: `/api/forum/content-reports/templates` }),
    }),
    getReportTemplatesByCategory: build.query<
      GetReportTemplatesByCategoryApiResponse,
      GetReportTemplatesByCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/content-reports/templates/category/${queryArg.category}`,
      }),
    }),
    getOwnReportHistory: build.query<
      GetOwnReportHistoryApiResponse,
      GetOwnReportHistoryApiArg
    >({
      query: () => ({ url: `/api/forum/content-reports/history/me` }),
    }),
    getActiveCategories: build.query<
      GetActiveCategoriesApiResponse,
      GetActiveCategoriesApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/categories`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          tag_id: queryArg.tagId,
          parent_category_id: queryArg.parentCategoryId,
          is_parent: queryArg.isParent,
          is_focused: queryArg.isFocused,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getChildCategories: build.query<
      GetChildCategoriesApiResponse,
      GetChildCategoriesApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/categories/${queryArg.parentId}/children`,
      }),
    }),
    getCategoryById: build.query<
      GetCategoryByIdApiResponse,
      GetCategoryByIdApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/categories/${queryArg.categoryId}`,
      }),
    }),
    getCategoryBySlug: build.query<
      GetCategoryBySlugApiResponse,
      GetCategoryBySlugApiArg
    >({
      query: (queryArg) => ({
        url: `/api/forum/categories/slug/${queryArg.slug}`,
      }),
    }),
    getRootCategories: build.query<
      GetRootCategoriesApiResponse,
      GetRootCategoriesApiArg
    >({
      query: () => ({ url: `/api/forum/categories/root` }),
    }),
    getCategoryHierarchy: build.query<
      GetCategoryHierarchyApiResponse,
      GetCategoryHierarchyApiArg
    >({
      query: () => ({ url: `/api/forum/categories/hierarchy` }),
    }),
    listDocuments: build.query<ListDocumentsApiResponse, ListDocumentsApiArg>({
      query: () => ({ url: `/api/docs` }),
    }),
    getDocument: build.query<GetDocumentApiResponse, GetDocumentApiArg>({
      query: (queryArg) => ({ url: `/api/docs/${queryArg.slug}` }),
    }),
    getUserStatus: build.query<GetUserStatusApiResponse, GetUserStatusApiArg>({
      query: () => ({ url: `/api/auth/status/user` }),
    }),
    getPendingActions: build.query<
      GetPendingActionsApiResponse,
      GetPendingActionsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/auth/status/pending-actions`,
        params: {
          identifier: queryArg.identifier,
        },
      }),
    }),
    getAllUsers: build.query<GetAllUsersApiResponse, GetAllUsersApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/users`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          current_user_first: queryArg.currentUserFirst,
          is_active: queryArg.isActive,
          is_connected: queryArg.isConnected,
          roles: queryArg.roles,
          groups: queryArg.groups,
          is_enabled: queryArg.isEnabled,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getUserHistory: build.query<
      GetUserHistoryApiResponse,
      GetUserHistoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/${queryArg.userId}/history`,
      }),
    }),
    getPendingInvites: build.query<
      GetPendingInvitesApiResponse,
      GetPendingInvitesApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/pending-invites`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          groups: queryArg.groups,
          invited_by_user_id: queryArg.invitedByUserId,
          onboarding_stage: queryArg.onboardingStage,
          is_enabled: queryArg.isEnabled,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getUserHistoryPaginated: build.query<
      GetUserHistoryPaginatedApiResponse,
      GetUserHistoryPaginatedApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/history`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          user_id: queryArg.userId,
          performed_by: queryArg.performedBy,
          action_types: queryArg.actionTypes,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    getAssignableGroups: build.query<
      GetAssignableGroupsApiResponse,
      GetAssignableGroupsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/groups/assignable`,
        params: {
          groupContext: queryArg.groupContext,
          userId: queryArg.userId,
        },
      }),
    }),
    getReasonDefinitions: build.query<
      GetReasonDefinitionsApiResponse,
      GetReasonDefinitionsApiArg
    >({
      query: () => ({ url: `/api/admin/users/audit/reasons` }),
    }),
    getAvailableActions: build.query<
      GetAvailableActionsApiResponse,
      GetAvailableActionsApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/users/actions/available`,
        params: {
          groupContext: queryArg.groupContext,
          userId: queryArg.userId,
        },
      }),
    }),
    getInactiveCount: build.query<
      GetInactiveCountApiResponse,
      GetInactiveCountApiArg
    >({
      query: () => ({ url: `/api/admin/forum/categories/inactive/count` }),
    }),
    generateSlug: build.query<GenerateSlugApiResponse, GenerateSlugApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/forum/categories/generate-slug`,
        params: {
          name: queryArg.name,
          excludeTagId: queryArg.excludeTagId,
        },
      }),
    }),
    getAllCategories: build.query<
      GetAllCategoriesApiResponse,
      GetAllCategoriesApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/categories/all`,
        params: {
          page: queryArg.page,
          size: queryArg.size,
          tag_id: queryArg.tagId,
          parent_category_id: queryArg.parentCategoryId,
          is_parent: queryArg.isParent,
          is_active: queryArg.isActive,
          search: queryArg.search,
          sort_by: queryArg.sortBy,
          sort_direction: queryArg.sortDirection,
        },
      }),
    }),
    terminateConnection: build.mutation<
      TerminateConnectionApiResponse,
      TerminateConnectionApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/connections/${queryArg.userId}/terminate`,
        method: "DELETE",
      }),
    }),
    declineConnection: build.mutation<
      DeclineConnectionApiResponse,
      DeclineConnectionApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/connections/requests/${queryArg.requesterId}/decline`,
        method: "DELETE",
      }),
    }),
    removeBookmark: build.mutation<
      RemoveBookmarkApiResponse,
      RemoveBookmarkApiArg
    >({
      query: (queryArg) => ({
        url: `/api/users/bookmarks/${queryArg.threadId}`,
        method: "DELETE",
      }),
    }),
    softDeleteThread: build.mutation<
      SoftDeleteThreadApiResponse,
      SoftDeleteThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}`,
        method: "DELETE",
      }),
    }),
    clearBestAnswer: build.mutation<
      ClearBestAnswerApiResponse,
      ClearBestAnswerApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/threads/${queryArg.threadId}/best-answer`,
        method: "DELETE",
      }),
    }),
    softDeleteAnyPost: build.mutation<
      SoftDeleteAnyPostApiResponse,
      SoftDeleteAnyPostApiArg
    >({
      query: (queryArg) => ({
        url: `/api/moderator/forum/posts/${queryArg.postId}`,
        method: "DELETE",
      }),
    }),
    unbanUser: build.mutation<UnbanUserApiResponse, UnbanUserApiArg>({
      query: (queryArg) => ({
        url: `/api/admin/users/${queryArg.userId}/unban`,
        method: "DELETE",
        body: queryArg.unbanRequest,
      }),
    }),
    permanentlyDeleteThread: build.mutation<
      PermanentlyDeleteThreadApiResponse,
      PermanentlyDeleteThreadApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/threads/${queryArg.threadId}/permanent`,
        method: "DELETE",
      }),
    }),
    removeTagFromCategories: build.mutation<
      RemoveTagFromCategoriesApiResponse,
      RemoveTagFromCategoriesApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/tags/${queryArg.tagId}/categories`,
        method: "DELETE",
        body: queryArg.removeTagFromCategories,
      }),
    }),
    permanentlyDeletePost: build.mutation<
      PermanentlyDeletePostApiResponse,
      PermanentlyDeletePostApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/posts/${queryArg.postId}/permanent`,
        method: "DELETE",
      }),
    }),
    purgeCategory: build.mutation<
      PurgeCategoryApiResponse,
      PurgeCategoryApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/categories/${queryArg.categoryId}/purge`,
        method: "DELETE",
      }),
    }),
    purgeOldCategories: build.mutation<
      PurgeOldCategoriesApiResponse,
      PurgeOldCategoriesApiArg
    >({
      query: (queryArg) => ({
        url: `/api/admin/forum/categories/purge-old`,
        method: "DELETE",
        params: {
          daysOld: queryArg.daysOld,
        },
      }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as generatedApi };
export type GetThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type GetThreadApiArg = {
  threadId: string;
};
export type UpdateOwnThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type UpdateOwnThreadApiArg = {
  threadId: string;
  updateOwnThreadRequest: UpdateOwnThreadRequest;
};
export type SoftOwnDeleteThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type SoftOwnDeleteThreadApiArg = {
  threadId: string;
};
export type GetPostApiResponse =
  /** status 200 OK */ StandardSuccessResponsePostResponse;
export type GetPostApiArg = {
  postId: string;
};
export type UpdateOwnPostApiResponse =
  /** status 200 OK */ StandardSuccessResponsePostResponse;
export type UpdateOwnPostApiArg = {
  postId: string;
  updatePostRequest: UpdatePostRequest;
};
export type DeleteOwnPostApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type DeleteOwnPostApiArg = {
  postId: string;
};
export type UpdateTagApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryTagResponse;
export type UpdateTagApiArg = {
  tagId: string;
  categoryTagRequest: CategoryTagRequest;
};
export type UpdateCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryResponse;
export type UpdateCategoryApiArg = {
  categoryId: string;
  updateCategoryRequest: UpdateCategoryRequest;
};
export type SoftDeleteCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type SoftDeleteCategoryApiArg = {
  categoryId: string;
};
export type ReactivateCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryResponse;
export type ReactivateCategoryApiArg = {
  categoryId: string;
};
export type WatchThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseWatchThreadResponse;
export type WatchThreadApiArg = {
  threadId: string;
};
export type UnwatchThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type UnwatchThreadApiArg = {
  threadId: string;
};
export type ResetPasswordApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type ResetPasswordApiArg = {
  resetPasswordRequest: ResetPasswordRequest;
};
export type RegisterUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseRegistrationResult;
export type RegisterUserApiArg = {
  registerUserRequest: RegisterUserRequest;
};
export type ReactivateAccountApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type ReactivateAccountApiArg = void;
export type AddFocusCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseFocusCategoryResponse;
export type AddFocusCategoryApiArg = {
  categoryId: string;
};
export type RemoveFocusCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type RemoveFocusCategoryApiArg = {
  categoryId: string;
};
export type RequestConnectionApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserConnectResponse;
export type RequestConnectionApiArg = {
  userId: string;
};
export type AcceptConnectionApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserConnectResponse;
export type AcceptConnectionApiArg = {
  requesterId: string;
};
export type GetMyBookmarksApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseBookmarkResponse;
export type GetMyBookmarksApiArg = {
  page?: number;
  size?: number;
  categoryId?: string;
  creatorId?: string;
  threadType?:
    "DISCUSSION" | "QUESTION" | "CRISIS_SUPPORT" | "PEER_REVIEW" | "POLL";
  threadStatus?: "OPEN" | "RESOLVED" | "CLOSED" | "ARCHIVED";
  hasContentWarning?: boolean;
  search?: string;
  sortBy?: "TITLE" | "BOOKMARKED_AT" | "LAST_ACTIVITY_AT" | "POST_COUNT";
  sortDirection?: string;
};
export type AddBookmarkApiResponse =
  /** status 200 OK */ StandardSuccessResponseBookmarkResponse;
export type AddBookmarkApiArg = {
  bookmarkRequest: BookmarkRequest;
};
export type WarnUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserWarningResponse;
export type WarnUserApiArg = {
  userId: string;
  warnUserRequest: WarnUserRequest;
};
export type MuteUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserRestrictionResponse;
export type MuteUserApiArg = {
  userId: string;
  muteUserRequest: MuteUserRequest;
};
export type SplitThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type SplitThreadApiArg = {
  threadId: string;
  splitThreadRequest: SplitThreadRequest;
};
export type MergeThreadsApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type MergeThreadsApiArg = {
  mergeThreadRequest: MergeThreadRequest;
};
export type RestorePostApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type RestorePostApiArg = {
  postId: string;
};
export type GetAllThreadsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseThreadResponse;
export type GetAllThreadsApiArg = {
  page?: number;
  size?: number;
  categoryId?: string;
  creatorId?: string;
  threadType?:
    "DISCUSSION" | "QUESTION" | "CRISIS_SUPPORT" | "PEER_REVIEW" | "POLL";
  threadStatus?: "OPEN" | "RESOLVED" | "CLOSED" | "ARCHIVED";
  isDeleted?: boolean;
  isFeatured?: boolean;
  hasContentWarning?: boolean;
  isBookmarked?: boolean;
  isWatched?: boolean;
  categoryTagId?: string;
  search?: string;
  sortBy?:
    "CREATED_AT" | "LAST_ACTIVITY_AT" | "POST_COUNT" | "VIEW_COUNT" | "TITLE";
  sortDirection?: string;
};
export type CreateThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type CreateThreadApiArg = {
  createThreadRequest: CreateThreadRequest;
};
export type SetBestAnswerAsOriginalPosterApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type SetBestAnswerAsOriginalPosterApiArg = {
  threadId: string;
  postId: string;
};
export type GetAllPostsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponsePostResponse;
export type GetAllPostsApiArg = {
  page?: number;
  size?: number;
  threadId?: string;
  authorId?: string;
  parentPostId?: string;
  postType?: "REPLY" | "ANSWER" | "SYSTEM_MESSAGE" | "MODERATOR_NOTE";
  hasContentWarning?: boolean;
  isDeleted?: boolean;
  search?: string;
  sortBy?: "CREATED_AT" | "UPDATED_AT";
  sortDirection?: string;
};
export type CreatePostApiResponse =
  /** status 200 OK */ StandardSuccessResponsePostResponse;
export type CreatePostApiArg = {
  createPostRequest: CreatePostRequest;
};
export type GetPostReactionsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePostReactionSummaryResponse;
export type GetPostReactionsApiArg = {
  postId: string;
};
export type AddPostReactionsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePostReactionSummaryResponse;
export type AddPostReactionsApiArg = {
  postId: string;
  addReactionRequest: AddReactionRequest;
};
export type RemovePostReactionApiResponse =
  /** status 200 OK */ StandardSuccessResponsePostReactionSummaryResponse;
export type RemovePostReactionApiArg = {
  postId: string;
};
export type CreateUserReportApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type CreateUserReportApiArg = {
  createUserReportRequest: CreateUserReportRequest;
};
export type CreateThreadReportApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type CreateThreadReportApiArg = {
  createThreadReportRequest: CreateThreadReportRequest;
};
export type CreatePostReportApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type CreatePostReportApiArg = {
  createPostReportRequest: CreatePostReportRequest;
};
export type VerifyApiResponse =
  /** status 200 OK */ StandardSuccessResponseVerificationDto;
export type VerifyApiArg = {
  verificationRequest: VerificationRequest;
};
export type RequestNewVerificationLinkApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type RequestNewVerificationLinkApiArg = {
  requestNewVerificationLinkRequest: RequestNewVerificationLinkRequest;
};
export type RefreshApiResponse =
  /** status 200 OK */ StandardSuccessResponseObject;
export type RefreshApiArg = void;
export type VerifyMfaApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type VerifyMfaApiArg = {
  mfaVerifyRequest: MfaVerifyRequest;
};
export type RecoverWithBackupCodeApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type RecoverWithBackupCodeApiArg = {
  mfaRecoveryRequest: MfaRecoveryRequest;
};
export type LogoutUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type LogoutUserApiArg = void;
export type LoginApiResponse =
  /** status 200 OK */ StandardSuccessResponseObject;
export type LoginApiArg = {
  loginRequest: LoginRequest;
};
export type InitiateForgotPasswordApiResponse =
  /** status 200 OK */ StandardSuccessResponseForgotPasswordInitResponse;
export type InitiateForgotPasswordApiArg = {
  forgotPasswordInitRequest: ForgotPasswordInitRequest;
};
export type CompleteForgotPasswordApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type CompleteForgotPasswordApiArg = {
  forgotPasswordRequest: ForgotPasswordRequest;
};
export type SuspendUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserRestrictionResponse;
export type SuspendUserApiArg = {
  userId: string;
  suspendUserRequest: SuspendUserRequest;
};
export type BanUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserRestrictionResponse;
export type BanUserApiArg = {
  userId: string;
  banUserRequest: BanUserRequest;
};
export type AdministrativeCorrectionApiResponse =
  /** status 200 OK */ StandardSuccessResponseOperationResponseUserResponse;
export type AdministrativeCorrectionApiArg = {
  userId: string;
  administrativeCorrectionRequest: AdministrativeCorrectionRequest;
};
export type PurgeExpiredAccountsApiResponse =
  /** status 200 OK */ StandardSuccessResponseInteger;
export type PurgeExpiredAccountsApiArg = void;
export type ReissueInvitationApiResponse =
  /** status 200 OK */ StandardSuccessResponseOperationResponseAdminCreateUserResponse;
export type ReissueInvitationApiArg = {
  userId: string;
  reissueInvitationRequest: ReissueInvitationRequest;
};
export type CreateUserAsAdminApiResponse =
  /** status 200 OK */ StandardSuccessResponseOperationResponseAdminCreateUserResponse;
export type CreateUserAsAdminApiArg = {
  adminCreateUserRequest: AdminCreateUserRequest;
};
export type SetupMfaApiResponse =
  /** status 200 OK */ StandardSuccessResponseMfaSetupResponse;
export type SetupMfaApiArg = void;
export type ConfirmMfaApiResponse =
  /** status 200 OK */ StandardSuccessResponseMfaConfirmResponse;
export type ConfirmMfaApiArg = {
  mfaConfirmRequest: MfaConfirmRequest;
};
export type CreateTagApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryTagResponse;
export type CreateTagApiArg = {
  categoryTagRequest: CategoryTagRequest;
};
export type DeleteTagsApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type DeleteTagsApiArg = {
  deleteTagRequest: DeleteTagRequest;
};
export type AssignTagToCategoriesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListCategoryTagAssignmentResponse;
export type AssignTagToCategoriesApiArg = {
  tagId: string;
  assignTagToCategories: AssignTagToCategories;
};
export type CreateCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryResponse;
export type CreateCategoryApiArg = {
  createCategoryRequest: CreateCategoryRequest;
};
export type AcknowledgeWarningApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type AcknowledgeWarningApiArg = {
  warningId: string;
};
export type SoftDeleteUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type SoftDeleteUserApiArg = void;
export type UpdateUserProfileApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserResponse;
export type UpdateUserProfileApiArg = {
  updateUserProfileRequest: UpdateUserProfileRequest;
};
export type CompleteOnboardingApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserResponse;
export type CompleteOnboardingApiArg = {
  updateUserProfileRequest: UpdateUserProfileRequest;
};
export type UnmuteUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type UnmuteUserApiArg = {
  userId: string;
  unMuteUserRequest: UnMuteUserRequest;
};
export type DeactivateWarningApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type DeactivateWarningApiArg = {
  warningId: string;
};
export type UnlockThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type UnlockThreadApiArg = {
  threadId: string;
};
export type UnArchiveThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type UnArchiveThreadApiArg = {
  threadId: string;
};
export type UpdateThreadTypeApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type UpdateThreadTypeApiArg = {
  threadId: string;
  updateThreadTypeRequest: UpdateThreadTypeRequest;
};
export type ToggleStickyApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type ToggleStickyApiArg = {
  threadId: string;
  sticky: boolean;
};
export type RestoreThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type RestoreThreadApiArg = {
  threadId: string;
};
export type MoveThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type MoveThreadApiArg = {
  threadId: string;
  categoryId: string;
};
export type LockThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type LockThreadApiArg = {
  threadId: string;
  lockThreadRequest: LockThreadRequest;
};
export type ToggleFeaturedApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type ToggleFeaturedApiArg = {
  threadId: string;
  featured: boolean;
};
export type AddThreadContentWarningApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type AddThreadContentWarningApiArg = {
  threadId: string;
  addContentWarningRequest: AddContentWarningRequest;
};
export type SetBestAnswerApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type SetBestAnswerApiArg = {
  threadId: string;
  postId: string;
};
export type ArchiveThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type ArchiveThreadApiArg = {
  threadId: string;
};
export type AddContentWarningApiResponse =
  /** status 200 OK */ StandardSuccessResponsePostResponse;
export type AddContentWarningApiArg = {
  postId: string;
  addContentWarningRequest: AddContentWarningRequest;
};
export type ResolveReportApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type ResolveReportApiArg = {
  reportId: string;
  resolveReportRequest: ResolveReportRequest;
};
export type EscalateReportApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type EscalateReportApiArg = {
  reportId: string;
  escalateReportRequest: EscalateReportRequest;
};
export type DismissReportApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type DismissReportApiArg = {
  reportId: string;
  dismissReportRequest: DismissReportRequest;
};
export type UpdatedReportDetailsApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type UpdatedReportDetailsApiArg = {
  reportId: string;
  updateReportDetailsRequest: UpdateReportDetailsRequest;
};
export type AssignReportApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type AssignReportApiArg = {
  reportId: string;
  moderatorId: string;
};
export type GetUserDetailsApiResponse =
  /** status 200 OK */ StandardSuccessResponseAdminUserDetailsDtoUserResponse;
export type GetUserDetailsApiArg = {
  userId: string;
};
export type UpdateUserAsAdminApiResponse =
  /** status 200 OK */ StandardSuccessResponseOperationResponseUserResponse;
export type UpdateUserAsAdminApiArg = {
  userId: string;
  adminUpdateUserRequest: AdminUpdateUserRequest;
};
export type UnsuspendUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type UnsuspendUserApiArg = {
  userId: string;
  unSuspendRequest: UnSuspendRequest;
};
export type GetPendingInviteDetailsApiResponse =
  /** status 200 OK */ StandardSuccessResponseAdminUserDetailsDtoPendingAdminInviteResponse;
export type GetPendingInviteDetailsApiArg = {
  userId: string;
};
export type UpdatePendingInviteApiResponse =
  /** status 200 OK */ StandardSuccessResponseOperationResponsePendingAdminInviteResponse;
export type UpdatePendingInviteApiArg = {
  userId: string;
  updatePendingAdminInviteRequest: UpdatePendingAdminInviteRequest;
};
export type RevokeInvitationApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type RevokeInvitationApiArg = {
  userId: string;
  revokeInvitationRequest: RevokeInvitationRequest;
};
export type GetActiveUsersApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseUserResponse;
export type GetActiveUsersApiArg = {
  page?: number;
  size?: number;
  currentUserFirst?: boolean;
  isConnected?: boolean;
  role?: (
    | "FORUM_MEMBER"
    | "TRUSTED_MEMBER"
    | "PEER_SUPPORTER"
    | "MODERATOR"
    | "ADMIN"
    | "SUPER_ADMIN"
  )[];
  groups?: (
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL"
  )[];
  search?: string;
  sortBy?:
    | "DISPLAY_NAME"
    | "DATE_JOINED"
    | "POST_COUNT"
    | "REPUTATION_SCORE"
    | "LAST_POSTED_AT"
    | "LAST_ACTIVITY_AT";
  sortDirection?: string;
};
export type GetUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserResponse;
export type GetUserApiArg = {
  userId: string;
};
export type GetUserWarningsApiResponse =
  /** status 200 OK */ StandardSuccessResponseListUserWarningResponse;
export type GetUserWarningsApiArg = {
  userId: string;
};
export type GetUserActiveWarningCountApiResponse =
  /** status 200 OK */ StandardSuccessResponseInteger;
export type GetUserActiveWarningCountApiArg = {
  userId: string;
};
export type GetUserSuspendStatusApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserRestrictionResponse;
export type GetUserSuspendStatusApiArg = {
  userId: string;
};
export type GetUserMuteStatusApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserRestrictionResponse;
export type GetUserMuteStatusApiArg = {
  userId: string;
};
export type GetUserBanStatusApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserRestrictionResponse;
export type GetUserBanStatusApiArg = {
  userId: string;
};
export type GetWatchThreadsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseWatchThreadResponse;
export type GetWatchThreadsApiArg = {
  page?: number;
  size?: number;
  categoryId?: string;
  creatorId?: string;
  threadType?:
    "DISCUSSION" | "QUESTION" | "CRISIS_SUPPORT" | "PEER_REVIEW" | "POLL";
  threadStatus?: "OPEN" | "RESOLVED" | "CLOSED" | "ARCHIVED";
  hasContentWarning?: boolean;
  isBookmarked?: boolean;
  notificationEnabled?: boolean;
  search?: string;
  sortBy?:
    | "CREATED_AT"
    | "LAST_ACTIVITY_AT"
    | "THREAD_TITLE"
    | "POST_COUNT"
    | "VIEW_COUNT";
  sortDirection?: string;
};
export type IsWatchingThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseBoolean;
export type IsWatchingThreadApiArg = {
  threadId: string;
};
export type GetWatchThreadsCountApiResponse =
  /** status 200 OK */ StandardSuccessResponseLong;
export type GetWatchThreadsCountApiArg = void;
export type GetMyHistoryApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseUserHistoryEntry;
export type GetMyHistoryApiArg = {
  page?: number;
  size?: number;
  sortBy?: "DATE_CREATED";
  sortDirection?: string;
};
export type GetFocusCategoriesApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseFocusCategoryResponse;
export type GetFocusCategoriesApiArg = {
  page?: number;
  size?: number;
  notificationEnabled?: boolean;
  search?: string;
  sortBy?: "CREATED_AT" | "CATEGORY_NAME";
  sortDirection?: string;
};
export type IsCategoryFocusedApiResponse =
  /** status 200 OK */ StandardSuccessResponseBoolean;
export type IsCategoryFocusedApiArg = {
  categoryId: string;
};
export type GetFocusCategoriesCountApiResponse =
  /** status 200 OK */ StandardSuccessResponseLong;
export type GetFocusCategoriesCountApiArg = void;
export type GetMyConnectionsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseUserConnectResponse;
export type GetMyConnectionsApiArg = {
  page?: number;
  size?: number;
  notificationEnabled?: boolean;
  search?: string;
  sortBy?: "CREATED_AT" | "DISPLAY_NAME";
  sortDirection?: string;
};
export type AreConnectedApiResponse =
  /** status 200 OK */ StandardSuccessResponseBoolean;
export type AreConnectedApiArg = {
  userId: string;
};
export type GetMyPendingRequestsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseUserConnectResponse;
export type GetMyPendingRequestsApiArg = {
  page?: number;
  size?: number;
  search?: string;
  connectionType?: "INCOMING" | "OUTGOING" | "ALL";
  sortBy?: "CREATED_AT" | "DISPLAY_NAME";
  sortDirection?: string;
};
export type GetPendingRequestsCountApiResponse =
  /** status 200 OK */ StandardSuccessResponseLong;
export type GetPendingRequestsCountApiArg = void;
export type GetMyConnectionCountApiResponse =
  /** status 200 OK */ StandardSuccessResponseLong;
export type GetMyConnectionCountApiArg = void;
export type IsBookmarkedApiResponse =
  /** status 200 OK */ StandardSuccessResponseBoolean;
export type IsBookmarkedApiArg = {
  threadId: string;
};
export type GetBookmarkCountByUserIdApiResponse =
  /** status 200 OK */ StandardSuccessResponseLong;
export type GetBookmarkCountByUserIdApiArg = void;
export type GetTimezonesApiResponse =
  /** status 200 OK */ StandardSuccessResponseTimezonesResponse;
export type GetTimezonesApiArg = {
  format?: string;
};
export type GetUserInfoApiResponse = /** status 200 OK */ {
  [key: string]: object;
};
export type GetUserInfoApiArg = void;
export type GetAdminContentApiResponse = /** status 200 OK */ string;
export type GetAdminContentApiArg = void;
export type GlobalSearchApiResponse =
  /** status 200 OK */ SliceGlobalSearchResult;
export type GlobalSearchApiArg = {
  query: string;
  sortBy?: string;
  page?: number;
  size?: number;
};
export type ModeratorResourceApiResponse = /** status 200 OK */ string;
export type ModeratorResourceApiArg = void;
export type MemberResourceApiResponse = /** status 200 OK */ string;
export type MemberResourceApiArg = void;
export type ForumTopicsApiResponse = /** status 200 OK */ string;
export type ForumTopicsApiArg = void;
export type AdminResourceApiResponse = /** status 200 OK */ string;
export type AdminResourceApiArg = void;
export type GetOnboardingStatusApiResponse =
  /** status 200 OK */ StandardSuccessResponseOnboardingStatusResponse;
export type GetOnboardingStatusApiArg = void;
export type GetAllReportsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseReportResponse;
export type GetAllReportsApiArg = {
  page?: number;
  size?: number;
  reporterId?: string;
  reportedUserId?: string;
  threadId?: string;
  postId?: string;
  targetType?: "THREAD" | "POST" | "USER";
  status?:
    "PENDING" | "UNDER_REVIEW" | "ACTION_TAKEN" | "DISMISSED" | "ESCALATED";
  category?:
    | "SPAM"
    | "HARASSMENT"
    | "SELF_HARM"
    | "SUICIDE"
    | "VIOLENCE"
    | "MISINFORMATION"
    | "PRIVACY_VIOLATION"
    | "INAPPROPRIATE"
    | "OTHER";
  severity?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  assignedTo?: string;
  reviewedBy?: string;
  search?: string;
  sortBy?: "SEVERITY" | "REPORTED_AT" | "LAST_MODIFIED_AT";
  sortDirection?: string;
};
export type GetReportApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type GetReportApiArg = {
  reportId: string;
};
export type GetUserReportHistoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserReportHistoryResponse;
export type GetUserReportHistoryApiArg = {
  userId: string;
};
export type GetDismissalReasonTemplatesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListDismissalReasonTemplateResponse;
export type GetDismissalReasonTemplatesApiArg = void;
export type GetModeratorActionTemplatesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListModerationActionTemplateResponse;
export type GetModeratorActionTemplatesApiArg = void;
export type GetThreadTypesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListThreadTypeDefinitionEntity;
export type GetThreadTypesApiArg = void;
export type GetThreadStatusesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListThreadStatusDefinitionEntity;
export type GetThreadStatusesApiArg = void;
export type GetAllTagsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseCategoryTagResponse;
export type GetAllTagsApiArg = {
  page?: number;
  size?: number;
  search?: string;
  sortBy?: "NAME" | "CREATED_AT" | "USAGE";
  sortDirection?: string;
};
export type GetTagByIdApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryTagResponse;
export type GetTagByIdApiArg = {
  tagId: string;
};
export type GetTagsForCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseListCategoryTagResponse;
export type GetTagsForCategoryApiArg = {
  categoryId: string;
};
export type GetTagBySlugApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryTagResponse;
export type GetTagBySlugApiArg = {
  slug: string;
};
export type GetReactionDefinitionsApiResponse =
  /** status 200 OK */ StandardSuccessResponseListReactionDefinitionResponse;
export type GetReactionDefinitionsApiArg = void;
export type GetOwnReportsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseReportResponse;
export type GetOwnReportsApiArg = {
  page?: number;
  size?: number;
  targetType?: "THREAD" | "POST" | "USER";
  status?:
    "PENDING" | "UNDER_REVIEW" | "ACTION_TAKEN" | "DISMISSED" | "ESCALATED";
  category?:
    | "SPAM"
    | "HARASSMENT"
    | "SELF_HARM"
    | "SUICIDE"
    | "VIOLENCE"
    | "MISINFORMATION"
    | "PRIVACY_VIOLATION"
    | "INAPPROPRIATE"
    | "OTHER";
  search?: string;
  sortBy?: "SEVERITY" | "REPORTED_AT" | "LAST_MODIFIED_AT";
  sortDirection?: string;
};
export type GetReport1ApiResponse =
  /** status 200 OK */ StandardSuccessResponseReportResponse;
export type GetReport1ApiArg = {
  reportId: string;
};
export type GetReportTemplatesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListReportTemplateResponse;
export type GetReportTemplatesApiArg = void;
export type GetReportTemplatesByCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseListReportTemplateResponse;
export type GetReportTemplatesByCategoryApiArg = {
  category:
    | "SPAM"
    | "HARASSMENT"
    | "SELF_HARM"
    | "SUICIDE"
    | "VIOLENCE"
    | "MISINFORMATION"
    | "PRIVACY_VIOLATION"
    | "INAPPROPRIATE"
    | "OTHER";
};
export type GetOwnReportHistoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserReportHistoryResponse;
export type GetOwnReportHistoryApiArg = void;
export type GetActiveCategoriesApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseCategoryResponse;
export type GetActiveCategoriesApiArg = {
  page?: number;
  size?: number;
  tagId?: string;
  parentCategoryId?: string;
  isParent?: boolean;
  isFocused?: boolean;
  search?: string;
  sortBy?: "SORT_ORDER" | "NAME" | "CREATED_AT";
  sortDirection?: string;
};
export type GetChildCategoriesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListCategoryResponse;
export type GetChildCategoriesApiArg = {
  parentId: string;
};
export type GetCategoryByIdApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryResponse;
export type GetCategoryByIdApiArg = {
  categoryId: string;
};
export type GetCategoryBySlugApiResponse =
  /** status 200 OK */ StandardSuccessResponseCategoryResponse;
export type GetCategoryBySlugApiArg = {
  slug: string;
};
export type GetRootCategoriesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListCategoryResponse;
export type GetRootCategoriesApiArg = void;
export type GetCategoryHierarchyApiResponse =
  /** status 200 OK */ StandardSuccessResponseListCategoryHierarchyDto;
export type GetCategoryHierarchyApiArg = void;
export type ListDocumentsApiResponse =
  /** status 200 OK */ StandardSuccessResponseListDocumentMetadata;
export type ListDocumentsApiArg = void;
export type GetDocumentApiResponse =
  /** status 200 OK */ StandardSuccessResponseString;
export type GetDocumentApiArg = {
  slug: string;
};
export type GetUserStatusApiResponse =
  /** status 200 OK */ StandardSuccessResponseUserStatusResponse;
export type GetUserStatusApiArg = void;
export type GetPendingActionsApiResponse =
  /** status 200 OK */ StandardSuccessResponsePendingActionsResponse;
export type GetPendingActionsApiArg = {
  identifier: string;
};
export type GetAllUsersApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseUserResponse;
export type GetAllUsersApiArg = {
  page?: number;
  size?: number;
  currentUserFirst?: boolean;
  isActive?: boolean;
  isConnected?: boolean;
  roles?: (
    | "FORUM_MEMBER"
    | "TRUSTED_MEMBER"
    | "PEER_SUPPORTER"
    | "MODERATOR"
    | "ADMIN"
    | "SUPER_ADMIN"
  )[];
  groups?: (
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL"
  )[];
  isEnabled?: boolean;
  search?: string;
  sortBy?:
    | "DISPLAY_NAME"
    | "DATE_JOINED"
    | "POST_COUNT"
    | "REPUTATION_SCORE"
    | "LAST_POSTED_AT"
    | "LAST_ACTIVITY_AT";
  sortDirection?: string;
};
export type GetUserHistoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseListUserHistoryEntry;
export type GetUserHistoryApiArg = {
  userId: string;
};
export type GetPendingInvitesApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponsePendingAdminInviteResponse;
export type GetPendingInvitesApiArg = {
  page?: number;
  size?: number;
  groups?: (
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL"
  )[];
  invitedByUserId?: string;
  onboardingStage?:
    | "AWAITING_VERIFICATION"
    | "AWAITING_PASSWORD_RESET"
    | "AWAITING_PROFILE_COMPLETION";
  isEnabled?: boolean;
  search?: string;
  sortBy?: "USERNAME" | "EMAIL" | "DATE_CREATED";
  sortDirection?: string;
};
export type GetUserHistoryPaginatedApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseUserHistoryEntry;
export type GetUserHistoryPaginatedApiArg = {
  page?: number;
  size?: number;
  userId?: string;
  performedBy?: string;
  actionTypes?: (
    | "CREATED"
    | "SYNCED"
    | "PROMOTED"
    | "DEMOTED"
    | "GROUP_CHANGED"
    | "ENABLED"
    | "DISABLED"
    | "INVITE_REISSUED"
    | "INVITE_REVOKED"
  )[];
  search?: string;
  sortBy?: "DATE_CREATED";
  sortDirection?: string;
};
export type GetAssignableGroupsApiResponse =
  /** status 200 OK */ StandardSuccessResponseListAssignableGroup;
export type GetAssignableGroupsApiArg = {
  groupContext: "CREATE" | "REISSUE" | "PENDING" | "SYNCED" | "REVOKE";
  userId?: string;
};
export type GetReasonDefinitionsApiResponse =
  /** status 200 OK */ StandardSuccessResponseListUserAuditReasonDefinitionGroupedDto;
export type GetReasonDefinitionsApiArg = void;
export type GetAvailableActionsApiResponse =
  /** status 200 OK */ StandardSuccessResponseListAvailableAction;
export type GetAvailableActionsApiArg = {
  groupContext: "CREATE" | "REISSUE" | "PENDING" | "SYNCED" | "REVOKE";
  userId?: string;
};
export type GetInactiveCountApiResponse =
  /** status 200 OK */ StandardSuccessResponseMapStringLong;
export type GetInactiveCountApiArg = void;
export type GenerateSlugApiResponse =
  /** status 200 OK */ StandardSuccessResponseSlugGenerationResponse;
export type GenerateSlugApiArg = {
  name: string;
  excludeTagId?: string;
};
export type GetAllCategoriesApiResponse =
  /** status 200 OK */ StandardSuccessResponsePaginatedResponseCategoryResponse;
export type GetAllCategoriesApiArg = {
  page?: number;
  size?: number;
  tagId?: string;
  parentCategoryId?: string;
  isParent?: boolean;
  isActive?: boolean;
  search?: string;
  sortBy?: "SORT_ORDER" | "NAME" | "CREATED_AT";
  sortDirection?: string;
};
export type TerminateConnectionApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type TerminateConnectionApiArg = {
  userId: string;
};
export type DeclineConnectionApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type DeclineConnectionApiArg = {
  requesterId: string;
};
export type RemoveBookmarkApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type RemoveBookmarkApiArg = {
  threadId: string;
};
export type SoftDeleteThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type SoftDeleteThreadApiArg = {
  threadId: string;
};
export type ClearBestAnswerApiResponse =
  /** status 200 OK */ StandardSuccessResponseThreadResponse;
export type ClearBestAnswerApiArg = {
  threadId: string;
};
export type SoftDeleteAnyPostApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type SoftDeleteAnyPostApiArg = {
  postId: string;
};
export type UnbanUserApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type UnbanUserApiArg = {
  userId: string;
  unbanRequest: UnbanRequest;
};
export type PermanentlyDeleteThreadApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type PermanentlyDeleteThreadApiArg = {
  threadId: string;
};
export type RemoveTagFromCategoriesApiResponse =
  /** status 200 OK */ StandardSuccessResponseListCategoryTagAssignmentResponse;
export type RemoveTagFromCategoriesApiArg = {
  tagId: string;
  removeTagFromCategories: RemoveTagFromCategories;
};
export type PermanentlyDeletePostApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type PermanentlyDeletePostApiArg = {
  postId: string;
};
export type PurgeCategoryApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type PurgeCategoryApiArg = {
  categoryId: string;
};
export type PurgeOldCategoriesApiResponse =
  /** status 200 OK */ StandardSuccessResponseVoid;
export type PurgeOldCategoriesApiArg = {
  daysOld?: number;
};
export type CategoryDetails = {
  id?: string;
  slug?: string;
  name?: string;
  description?: string;
  colorTheme?: string;
  contentWarningType?:
    | "NONE"
    | "SELF_HARM"
    | "SUICIDE"
    | "TRAUMA"
    | "ABUSE"
    | "VIOLENCE"
    | "SUBSTANCE_USE"
    | "EATING_DISORDERS";
  isParent?: boolean;
  isChild?: boolean;
  canView?: boolean;
  parentCategory?: CategoryDetails;
};
export type CategoryTagDetails = {
  id?: string;
  name?: string;
  slug?: string;
  description?: string;
};
export type UserDetails = {
  userId?: string;
  displayName?: string;
  avatarUrl?: string;
  initials?: string;
  lastActiveAt?: string;
  profileAccess?: "FULL" | "RESTRICTED" | "ANONYMOUS";
  self?: boolean;
};
export type EnumDetailResponse = {
  name?: string;
  displayName?: string;
  description?: string;
};
export type PostDetails = {
  id?: string;
  content?: string;
  postType?: "REPLY" | "ANSWER" | "SYSTEM_MESSAGE" | "MODERATOR_NOTE";
  author?: UserDetails;
  isDeleted?: boolean;
  isAnonymous?: boolean;
  createdAt?: string;
  canView?: boolean;
};
export type ThreadResponse = {
  id?: string;
  category?: CategoryDetails;
  categoryTags?: CategoryTagDetails[];
  creator?: UserDetails;
  title?: string;
  threadType?: EnumDetailResponse;
  threadStatus?: EnumDetailResponse;
  contentWarningType?: EnumDetailResponse;
  contentWarningCustomText?: string;
  isSticky?: boolean;
  isFeatured?: boolean;
  isBookmarked?: boolean;
  isWatched?: boolean;
  bookmarkCount?: number;
  postCount?: number;
  viewCount?: number;
  bestAnswerPost?: PostDetails;
  resolvedBy?: UserDetails;
  resolvedAt?: string;
  lockReason?: string;
  lockedBy?: UserDetails;
  lockedAt?: string;
  lockExpiresAt?: string;
  lastEditedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  lastActivityAt?: string;
  canView?: boolean;
};
export type StandardSuccessResponseThreadResponse = {
  success?: boolean;
  message?: string;
  data?: ThreadResponse;
  timestamp?: string;
};
export type UpdateOwnThreadRequest = {
  title?: string;
  editReason:
    | "TYPO_FIX"
    | "ADDED_CONTEXT"
    | "CONTENT_WARNING_ADDED"
    | "CLARIFICATION"
    | "REMOVED_PERSONAL_INFO"
    | "CONTENT_POLICY_VIOLATION"
    | "FORMATTING"
    | "OTHER";
  editReasonCustomText?: string;
  contentWarningType?:
    | "NONE"
    | "SELF_HARM"
    | "SUICIDE"
    | "TRAUMA"
    | "ABUSE"
    | "VIOLENCE"
    | "SUBSTANCE_USE"
    | "EATING_DISORDERS";
  contentWarningCustomText?: string;
  tags?: string[];
};
export type StandardSuccessResponseVoid = {
  success?: boolean;
  message?: string;
  data?: object;
  timestamp?: string;
};
export type ThreadDetails = {
  id?: string;
  title?: string;
  creator?: UserDetails;
  threadType?: EnumDetailResponse;
  threadStatus?: EnumDetailResponse;
  postCount?: number;
  viewCount?: number;
  lastActivityAt?: string;
  contentWarningType?: EnumDetailResponse;
  isSticky?: boolean;
  isFeatured?: boolean;
  isOpen?: boolean;
  canView?: boolean;
};
export type PostResponse = {
  id?: string;
  thread?: ThreadDetails;
  parentPost?: PostDetails;
  author?: UserDetails;
  anonymousIdentifier?: string;
  postType?: "REPLY" | "ANSWER" | "SYSTEM_MESSAGE" | "MODERATOR_NOTE";
  content?: string;
  wordCount?: number;
  contentWarningType?: EnumDetailResponse;
  contentWarningCustomText?: string;
  isFlaggedForReview?: boolean;
  isEdited?: boolean;
  editReason?:
    | "TYPO_FIX"
    | "ADDED_CONTEXT"
    | "CONTENT_WARNING_ADDED"
    | "CLARIFICATION"
    | "REMOVED_PERSONAL_INFO"
    | "CONTENT_POLICY_VIOLATION"
    | "FORMATTING"
    | "OTHER";
  editReasonCustomText?: string;
  editedAt?: string;
  editedBy?: UserDetails;
  isAnonymous?: boolean;
  isDeleted?: boolean;
  reactionCount?: number;
  createdAt?: string;
  updatedAt?: string;
  canView?: boolean;
};
export type StandardSuccessResponsePostResponse = {
  success?: boolean;
  message?: string;
  data?: PostResponse;
  timestamp?: string;
};
export type UpdatePostRequest = {
  content: string;
  editReason:
    | "TYPO_FIX"
    | "ADDED_CONTEXT"
    | "CONTENT_WARNING_ADDED"
    | "CLARIFICATION"
    | "REMOVED_PERSONAL_INFO"
    | "CONTENT_POLICY_VIOLATION"
    | "FORMATTING"
    | "OTHER";
  editReasonCustomText?: string;
  contentWarningType?:
    | "NONE"
    | "SELF_HARM"
    | "SUICIDE"
    | "TRAUMA"
    | "ABUSE"
    | "VIOLENCE"
    | "SUBSTANCE_USE"
    | "EATING_DISORDERS";
  contentWarningCustomText?: string;
};
export type CategoryTagResponse = {
  id?: string;
  name?: string;
  slug?: string;
  description?: string;
  usage?: number;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: UserDetails;
};
export type StandardSuccessResponseCategoryTagResponse = {
  success?: boolean;
  message?: string;
  data?: CategoryTagResponse;
  timestamp?: string;
};
export type CategoryTagRequest = {
  name: string;
  description?: string;
};
export type CategoryResponse = {
  id?: string;
  name?: string;
  slug?: string;
  description?: string;
  colorTheme?: string;
  parentCategory?: CategoryDetails;
  contentWarningType?: EnumDetailResponse;
  contentWarningCustomText?: string;
  isActive?: boolean;
  sortOrder?: number;
  createdAt?: string;
  isParent?: boolean;
  isChild?: boolean;
  isFocused?: boolean;
  tags?: CategoryTagDetails[];
  threadCount?: number;
  canView?: boolean;
};
export type StandardSuccessResponseCategoryResponse = {
  success?: boolean;
  message?: string;
  data?: CategoryResponse;
  timestamp?: string;
};
export type UpdateCategoryRequest = {
  name?: string;
  slug?: string;
  description?: string;
  colorTheme?: string;
  parentCategoryId?: string;
  contentWarningType?:
    | "NONE"
    | "SELF_HARM"
    | "SUICIDE"
    | "TRAUMA"
    | "ABUSE"
    | "VIOLENCE"
    | "SUBSTANCE_USE"
    | "EATING_DISORDERS";
  contentWarningCustomText?: string;
  sortOrder?: number;
  isActive?: boolean;
  tagIds?: string[];
};
export type WatchThreadResponse = {
  id?: string;
  notificationEnabled?: boolean;
  watchedAt?: string;
  thread?: ThreadDetails;
  category?: CategoryDetails;
  isBookmarked?: boolean;
  canView?: boolean;
};
export type StandardSuccessResponseWatchThreadResponse = {
  success?: boolean;
  message?: string;
  data?: WatchThreadResponse;
  timestamp?: string;
};
export type ResetPasswordRequest = {
  newPassword: string;
  confirmPassword: string;
};
export type RegistrationResult = {
  email?: string;
  emailSent?: boolean;
};
export type StandardSuccessResponseRegistrationResult = {
  success?: boolean;
  message?: string;
  data?: RegistrationResult;
  timestamp?: string;
};
export type RegisterUserRequest = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
};
export type FocusCategoryResponse = {
  id?: string;
  notificationEnabled?: boolean;
  focusedAt?: string;
  category?: CategoryDetails;
  threadCount?: number;
  canView?: boolean;
};
export type StandardSuccessResponseFocusCategoryResponse = {
  success?: boolean;
  message?: string;
  data?: FocusCategoryResponse;
  timestamp?: string;
};
export type ConnectionParticipants = {
  initiatedBy?: UserDetails;
  recipient?: UserDetails;
};
export type UserConnectResponse = {
  id?: string;
  connectionStatus?: EnumDetailResponse;
  notificationEnabled?: boolean;
  createdAt?: string;
  otherUser?: UserDetails;
  participants?: ConnectionParticipants;
  connectionType?: EnumDetailResponse;
};
export type StandardSuccessResponseUserConnectResponse = {
  success?: boolean;
  message?: string;
  data?: UserConnectResponse;
  timestamp?: string;
};
export type BookmarkResponse = {
  id?: string;
  notes?: string;
  bookmarkedAt?: string;
  thread?: ThreadDetails;
  category?: CategoryDetails;
  canView?: boolean;
};
export type SortOption = {
  value?: string;
  label?: string;
  defaultDirection?: string;
  default?: boolean;
};
export type FilterMetadataObject = {
  filters?: object;
  sortOptions?: SortOption[];
};
export type PaginatedResponseBookmarkResponse = {
  content?: BookmarkResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseBookmarkResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseBookmarkResponse;
  timestamp?: string;
};
export type StandardSuccessResponseBookmarkResponse = {
  success?: boolean;
  message?: string;
  data?: BookmarkResponse;
  timestamp?: string;
};
export type BookmarkRequest = {
  threadId: string;
  notes?: string;
};
export type UserWarningResponse = {
  id?: string;
  userId?: string;
  warnedBy?: string;
  warnedByDisplayName?: string;
  warningType?: "INFORMAL" | "FORMAL" | "FINAL" | "POLICY_VIOLATION";
  warningText?: string;
  relatedPostId?: string;
  relatedThreadId?: string;
  relatedReportId?: string;
  warnedAt?: string;
  acknowledgedAt?: string;
  expiresAt?: string;
  isActive?: boolean;
};
export type StandardSuccessResponseUserWarningResponse = {
  success?: boolean;
  message?: string;
  data?: UserWarningResponse;
  timestamp?: string;
};
export type WarnUserRequest = {
  warningType: "INFORMAL" | "FORMAL" | "FINAL" | "POLICY_VIOLATION";
  warningText: string;
  relatedPostId?: string;
  relatedThreadId?: string;
  relatedReportId?: string;
  expiresInDays?: number;
};
export type UserRestrictionResponse = {
  id?: string;
  userId?: string;
  restrictionType?:
    "MUTE" | "POSTING_BAN" | "CATEGORY_BAN" | "SUSPENSION" | "PERMANENT_BAN";
  reason?: string;
  imposedBy?: string;
  imposedByDisplayName?: string;
  relatedReportId?: string;
  relatedThreadId?: string;
  restrictedCategoryId?: string;
  startsAt?: string;
  expiresAt?: string;
  isActive?: boolean;
  liftedAt?: string;
  liftedBy?: string;
  liftReason?: string;
};
export type StandardSuccessResponseUserRestrictionResponse = {
  success?: boolean;
  message?: string;
  data?: UserRestrictionResponse;
  timestamp?: string;
};
export type MuteUserRequest = {
  reason: string;
  durationHours: number;
  relatedReportId?: string;
};
export type SplitThreadRequest = {
  postIds: string[];
  newThreadTitle: string;
};
export type MergeThreadRequest = {
  sourceThreadId: string;
  destinationThreadId: string;
};
export type PaginatedResponseThreadResponse = {
  content?: ThreadResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseThreadResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseThreadResponse;
  timestamp?: string;
};
export type CreateThreadRequest = {
  categoryId: string;
  title: string;
  threadType?:
    "DISCUSSION" | "QUESTION" | "CRISIS_SUPPORT" | "PEER_REVIEW" | "POLL";
  contentWarningType?:
    | "NONE"
    | "SELF_HARM"
    | "SUICIDE"
    | "TRAUMA"
    | "ABUSE"
    | "VIOLENCE"
    | "SUBSTANCE_USE"
    | "EATING_DISORDERS";
  contentWarningCustomText?: string;
  tags?: string[];
};
export type PaginatedResponsePostResponse = {
  content?: PostResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponsePostResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponsePostResponse;
  timestamp?: string;
};
export type CreatePostRequest = {
  threadId: string;
  parentPostId?: string;
  postType?: "REPLY" | "ANSWER" | "SYSTEM_MESSAGE" | "MODERATOR_NOTE";
  content: string;
  contentWarningType?:
    | "NONE"
    | "SELF_HARM"
    | "SUICIDE"
    | "TRAUMA"
    | "ABUSE"
    | "VIOLENCE"
    | "SUBSTANCE_USE"
    | "EATING_DISORDERS";
  contentWarningCustomText?: string;
  isAnonymous?: boolean;
  customAnonymousName?: string;
};
export type ReactionSummaryResponse = {
  reactionType?:
    | "UPVOTE"
    | "HELPFUL"
    | "SUPPORTIVE"
    | "INSIGHTFUL"
    | "HUGS"
    | "RELATABLE"
    | "BRAVE"
    | "HOPE";
  displayName?: string;
  iconClass?: string;
  count?: number;
  userReacted?: boolean;
};
export type PostReactionSummaryResponse = {
  totalReactionCount?: number;
  reactions?: ReactionSummaryResponse[];
};
export type StandardSuccessResponsePostReactionSummaryResponse = {
  success?: boolean;
  message?: string;
  data?: PostReactionSummaryResponse;
  timestamp?: string;
};
export type AddReactionRequest = {
  reactionType:
    | "UPVOTE"
    | "HELPFUL"
    | "SUPPORTIVE"
    | "INSIGHTFUL"
    | "HUGS"
    | "RELATABLE"
    | "BRAVE"
    | "HOPE";
};
export type ReportResponse = {
  id?: string;
  severity?: EnumDetailResponse;
  status?: EnumDetailResponse;
  targetType?: EnumDetailResponse;
  actionTaken?: EnumDetailResponse;
  reportCategory?: EnumDetailResponse;
  resolutionNotes?: string;
  actionTakenDetails?: string;
  reportedAt?: string;
  lastModifiedAt?: string;
  isAnonymous?: boolean;
  assignedAt?: string;
  reviewedAt?: string;
  details?: string;
  dismissalReason?: EnumDetailResponse;
  reporter?: UserDetails;
  assignedModerator?: UserDetails;
  reviewer?: UserDetails;
  reason?: string;
};
export type StandardSuccessResponseReportResponse = {
  success?: boolean;
  message?: string;
  data?: ReportResponse;
  timestamp?: string;
};
export type CreateUserReportRequest = {
  reportedUserId: string;
  reportCategory:
    | "SPAM"
    | "HARASSMENT"
    | "SELF_HARM"
    | "SUICIDE"
    | "VIOLENCE"
    | "MISINFORMATION"
    | "PRIVACY_VIOLATION"
    | "INAPPROPRIATE"
    | "OTHER";
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  reason: string;
  details?: string;
  isAnonymous?: boolean;
};
export type CreateThreadReportRequest = {
  threadId: string;
  reportedUserId?: string;
  reportCategory:
    | "SPAM"
    | "HARASSMENT"
    | "SELF_HARM"
    | "SUICIDE"
    | "VIOLENCE"
    | "MISINFORMATION"
    | "PRIVACY_VIOLATION"
    | "INAPPROPRIATE"
    | "OTHER";
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  reason: string;
  details?: string;
  isAnonymous?: boolean;
};
export type CreatePostReportRequest = {
  postId: string;
  reportCategory:
    | "SPAM"
    | "HARASSMENT"
    | "SELF_HARM"
    | "SUICIDE"
    | "VIOLENCE"
    | "MISINFORMATION"
    | "PRIVACY_VIOLATION"
    | "INAPPROPRIATE"
    | "OTHER";
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  reason: string;
  details?: string;
  isAnonymous?: boolean;
};
export type VerificationMetadata = {
  userId?: string;
  username?: string;
  email?: string;
};
export type VerificationDto = {
  type?: "INVITED" | "SELF_REG" | "APP_USER";
  groupPath?: string;
  metadata?: VerificationMetadata;
};
export type StandardSuccessResponseVerificationDto = {
  success?: boolean;
  message?: string;
  data?: VerificationDto;
  timestamp?: string;
};
export type VerificationRequest = {
  token: string;
  email: string;
};
export type RequestNewVerificationLinkRequest = {
  email: string;
};
export type StandardSuccessResponseObject = {
  success?: boolean;
  message?: string;
  data?: object;
  timestamp?: string;
};
export type MfaVerifyRequest = {
  otpCode: string;
};
export type MfaRecoveryRequest = {
  backupCode: string;
};
export type LoginRequest = {
  username: string;
  password: string;
};
export type ForgotPasswordInitResponse = {
  otpSent?: boolean;
  email?: string;
  otpLength?: number;
  expirySeconds?: number;
};
export type StandardSuccessResponseForgotPasswordInitResponse = {
  success?: boolean;
  message?: string;
  data?: ForgotPasswordInitResponse;
  timestamp?: string;
};
export type ForgotPasswordInitRequest = {
  email: string;
};
export type ForgotPasswordRequest = {
  email: string;
  otpCode: string;
  newPassword: string;
  confirmPassword: string;
};
export type SuspendUserRequest = {
  reason: string;
  durationDays: number;
  relatedReportId?: string;
};
export type BanUserRequest = {
  reason: string;
  relatedReportId?: string;
};
export type TimezoneDetails = {
  id?: string;
  displayName?: string;
  offset?: string;
  region?: string;
};
export type UserResponse = {
  userId?: string;
  email?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  dateJoined?: string;
  pendingEmail?: string;
  initials?: string;
  isOnboarding?: boolean;
  displayName?: string;
  avatarUrl?: string;
  timezone?: string;
  timezoneDetails?: TimezoneDetails;
  language?: string;
  profileVisibility?: EnumDetailResponse;
  profileAccess?: "FULL" | "RESTRICTED" | "ANONYMOUS";
  postsCount?: number;
  reputationScore?: number;
  lastActiveAt?: string;
  lastPostedAt?: string;
  lastLoginAt?: string;
  accountStatus?: EnumDetailResponse;
  isActive?: boolean;
  isEnabled?: boolean;
  roles?: EnumDetailResponse[];
  groups?: EnumDetailResponse[];
  isConnected?: boolean;
  self?: boolean;
};
export type GroupPathDetailResponse = {
  name?: string;
  displayName?: string;
  description?: string;
  path?: string;
};
export type UserAuditReasonDefinitionDto = {
  key?:
    | "EXCEPTIONAL_CONTRIBUTION"
    | "TRUSTED_ESTABLISHED"
    | "PROFESSIONAL_CREDENTIALS"
    | "MODERATOR_NOMINATION"
    | "COMMUNITY_BUILDER"
    | "MENTORSHIP"
    | "CONSISTENT_CONTRIBUTIONS"
    | "LEADERSHIP_QUALITIES"
    | "ADMIN_APPOINTMENT"
    | "ADMIN_PROMOTION"
    | "PEER_SUPPORT_EXCELLENCE"
    | "SAFETY_ADVOCATE"
    | "POLICY_VIOLATION"
    | "INACTIVITY"
    | "REQUESTED_DEMOTION"
    | "CODE_OF_CONDUCT_VIOLATION"
    | "ROLE_MISMATCH"
    | "TEMPORARY_STEP_DOWN"
    | "TEMP_SUSPENSION"
    | "SECURITY_CONCERN"
    | "USER_REQUEST_DISABLE"
    | "DUPLICATE_ACCOUNT"
    | "SAFETY_CONCERN"
    | "ANONYMIZED_RETAINED"
    | "ADMIN_MANUAL_LOCK"
    | "ACCOUNT_RECOVERY"
    | "SUSPENSION_LIFTED"
    | "ACTION_REVERSED"
    | "USER_REQUEST_ENABLE"
    | "READY_TO_RETURN"
    | "ADMIN_CORRECTION"
    | "PENDING_TRACK_CHANGED"
    | "ROLE_REALIGNMENT"
    | "SYSTEM_MIGRATION"
    | "ERROR_CORRECTION"
    | "INVITE_EXPIRED"
    | "EMAIL_BOUNCED"
    | "USER_REQUEST_RESEND"
    | "ADMIN_CORRECTION_REISSUE"
    | "EMAIL_UPDATED"
    | "INVITE_CANCELLED"
    | "USER_REQUEST_REVOKE"
    | "DUPLICATE_INVITE"
    | "POLICY_VIOLATION_INVITE"
    | "USER_NO_LONGER_INTERESTED"
    | "USER_REQUEST_PAUSE"
    | "SYSTEM_AUTO";
  description?: string;
  actionType?:
    | "CREATED"
    | "SYNCED"
    | "PROMOTED"
    | "DEMOTED"
    | "GROUP_CHANGED"
    | "ENABLED"
    | "DISABLED"
    | "INVITE_REISSUED"
    | "INVITE_REVOKED";
  sortOrder?: number;
  documentSlug?: string;
};
export type AssignableGroup = {
  group?: GroupPathDetailResponse;
  isCurrent?: boolean;
  action?: EnumDetailResponse;
  expectedAuditActions?: EnumDetailResponse[];
  validReasons?: UserAuditReasonDefinitionDto[];
  warningMessage?: string;
};
export type AvailableAction = {
  actionType?: EnumDetailResponse;
  validReasons?: UserAuditReasonDefinitionDto[];
};
export type GroupsAndActions = {
  groups?: AssignableGroup[];
  actions?: AvailableAction[];
};
export type UserAuditSnapshot = {
  group?:
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL";
  isEnabled?: boolean;
};
export type UserHistoryEntry = {
  action?: EnumDetailResponse;
  oldValue?: UserAuditSnapshot;
  newValue?: UserAuditSnapshot;
  performedBy?: UserDetails;
  targetUser?: UserDetails;
  suggestedReason?: UserAuditReasonDefinitionDto;
  customReason?: string;
  timeStamp?: string;
};
export type OperationResponseUserResponse = {
  result?: UserResponse;
  available?: GroupsAndActions;
  context?: EnumDetailResponse;
  guidelines?: string;
  recentHistory?: UserHistoryEntry[];
};
export type StandardSuccessResponseOperationResponseUserResponse = {
  success?: boolean;
  message?: string;
  data?: OperationResponseUserResponse;
  timestamp?: string;
};
export type AdministrativeCorrectionRequest = {
  targetGroup:
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL";
  reasonKey:
    | "EXCEPTIONAL_CONTRIBUTION"
    | "TRUSTED_ESTABLISHED"
    | "PROFESSIONAL_CREDENTIALS"
    | "MODERATOR_NOMINATION"
    | "COMMUNITY_BUILDER"
    | "MENTORSHIP"
    | "CONSISTENT_CONTRIBUTIONS"
    | "LEADERSHIP_QUALITIES"
    | "ADMIN_APPOINTMENT"
    | "ADMIN_PROMOTION"
    | "PEER_SUPPORT_EXCELLENCE"
    | "SAFETY_ADVOCATE"
    | "POLICY_VIOLATION"
    | "INACTIVITY"
    | "REQUESTED_DEMOTION"
    | "CODE_OF_CONDUCT_VIOLATION"
    | "ROLE_MISMATCH"
    | "TEMPORARY_STEP_DOWN"
    | "TEMP_SUSPENSION"
    | "SECURITY_CONCERN"
    | "USER_REQUEST_DISABLE"
    | "DUPLICATE_ACCOUNT"
    | "SAFETY_CONCERN"
    | "ANONYMIZED_RETAINED"
    | "ADMIN_MANUAL_LOCK"
    | "ACCOUNT_RECOVERY"
    | "SUSPENSION_LIFTED"
    | "ACTION_REVERSED"
    | "USER_REQUEST_ENABLE"
    | "READY_TO_RETURN"
    | "ADMIN_CORRECTION"
    | "PENDING_TRACK_CHANGED"
    | "ROLE_REALIGNMENT"
    | "SYSTEM_MIGRATION"
    | "ERROR_CORRECTION"
    | "INVITE_EXPIRED"
    | "EMAIL_BOUNCED"
    | "USER_REQUEST_RESEND"
    | "ADMIN_CORRECTION_REISSUE"
    | "EMAIL_UPDATED"
    | "INVITE_CANCELLED"
    | "USER_REQUEST_REVOKE"
    | "DUPLICATE_INVITE"
    | "POLICY_VIOLATION_INVITE"
    | "USER_NO_LONGER_INTERESTED"
    | "USER_REQUEST_PAUSE"
    | "SYSTEM_AUTO";
  customReason?: string;
  acknowledged: boolean;
};
export type StandardSuccessResponseInteger = {
  success?: boolean;
  message?: string;
  data?: number;
  timestamp?: string;
};
export type AdminCreateUserResponse = {
  userId?: string;
  username?: string;
  temporaryPassword?: string;
  invitationLink?: string;
  emailSent?: boolean;
};
export type OperationResponseAdminCreateUserResponse = {
  result?: AdminCreateUserResponse;
  available?: GroupsAndActions;
  context?: EnumDetailResponse;
  guidelines?: string;
  recentHistory?: UserHistoryEntry[];
};
export type StandardSuccessResponseOperationResponseAdminCreateUserResponse = {
  success?: boolean;
  message?: string;
  data?: OperationResponseAdminCreateUserResponse;
  timestamp?: string;
};
export type ReissueInvitationRequest = {
  email: string;
  group?:
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL";
  reasonKey?:
    | "EXCEPTIONAL_CONTRIBUTION"
    | "TRUSTED_ESTABLISHED"
    | "PROFESSIONAL_CREDENTIALS"
    | "MODERATOR_NOMINATION"
    | "COMMUNITY_BUILDER"
    | "MENTORSHIP"
    | "CONSISTENT_CONTRIBUTIONS"
    | "LEADERSHIP_QUALITIES"
    | "ADMIN_APPOINTMENT"
    | "ADMIN_PROMOTION"
    | "PEER_SUPPORT_EXCELLENCE"
    | "SAFETY_ADVOCATE"
    | "POLICY_VIOLATION"
    | "INACTIVITY"
    | "REQUESTED_DEMOTION"
    | "CODE_OF_CONDUCT_VIOLATION"
    | "ROLE_MISMATCH"
    | "TEMPORARY_STEP_DOWN"
    | "TEMP_SUSPENSION"
    | "SECURITY_CONCERN"
    | "USER_REQUEST_DISABLE"
    | "DUPLICATE_ACCOUNT"
    | "SAFETY_CONCERN"
    | "ANONYMIZED_RETAINED"
    | "ADMIN_MANUAL_LOCK"
    | "ACCOUNT_RECOVERY"
    | "SUSPENSION_LIFTED"
    | "ACTION_REVERSED"
    | "USER_REQUEST_ENABLE"
    | "READY_TO_RETURN"
    | "ADMIN_CORRECTION"
    | "PENDING_TRACK_CHANGED"
    | "ROLE_REALIGNMENT"
    | "SYSTEM_MIGRATION"
    | "ERROR_CORRECTION"
    | "INVITE_EXPIRED"
    | "EMAIL_BOUNCED"
    | "USER_REQUEST_RESEND"
    | "ADMIN_CORRECTION_REISSUE"
    | "EMAIL_UPDATED"
    | "INVITE_CANCELLED"
    | "USER_REQUEST_REVOKE"
    | "DUPLICATE_INVITE"
    | "POLICY_VIOLATION_INVITE"
    | "USER_NO_LONGER_INTERESTED"
    | "USER_REQUEST_PAUSE"
    | "SYSTEM_AUTO";
  customReason?: string;
  sendInvitationEmail?: boolean;
};
export type AdminCreateUserRequest = {
  email: string;
  firstName: string;
  lastName: string;
  username?: string;
  group:
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL";
  sendInvitationEmail?: boolean;
};
export type MfaSetupResponse = {
  setupRequired?: boolean;
  email?: string;
  otpLength?: number;
  expirySeconds?: number;
};
export type StandardSuccessResponseMfaSetupResponse = {
  success?: boolean;
  message?: string;
  data?: MfaSetupResponse;
  timestamp?: string;
};
export type MfaConfirmResponse = {
  enabled?: boolean;
  backupCodes?: string[];
};
export type StandardSuccessResponseMfaConfirmResponse = {
  success?: boolean;
  message?: string;
  data?: MfaConfirmResponse;
  timestamp?: string;
};
export type MfaConfirmRequest = {
  otpCode: string;
};
export type DeleteTagRequest = {
  tagIds: string[];
};
export type CategoryTagAssignmentResponse = {
  category?: CategoryDetails;
  tag?: CategoryTagDetails;
  assignedBy?: UserDetails;
  assignedAt?: string;
};
export type StandardSuccessResponseListCategoryTagAssignmentResponse = {
  success?: boolean;
  message?: string;
  data?: CategoryTagAssignmentResponse[];
  timestamp?: string;
};
export type AssignTagToCategories = {
  categoryIds: string[];
};
export type CreateCategoryRequest = {
  name: string;
  slug?: string;
  description?: string;
  colorTheme?: string;
  parentCategoryId?: string;
  contentWarningType?:
    | "NONE"
    | "SELF_HARM"
    | "SUICIDE"
    | "TRAUMA"
    | "ABUSE"
    | "VIOLENCE"
    | "SUBSTANCE_USE"
    | "EATING_DISORDERS";
  contentWarningCustomText?: string;
  sortOrder?: number;
  tagIds?: string[];
};
export type StandardSuccessResponseUserResponse = {
  success?: boolean;
  message?: string;
  data?: UserResponse;
  timestamp?: string;
};
export type JsonNullableString = {
  present?: boolean;
  undefined?: boolean;
};
export type JsonNullableProfileVisibility = {
  present?: boolean;
  undefined?: boolean;
};
export type UpdateUserProfileRequest = {
  email?: JsonNullableString;
  firstName?: JsonNullableString;
  lastName?: JsonNullableString;
  bio?: JsonNullableString;
  displayName?: JsonNullableString;
  avatarUrl?: JsonNullableString;
  timezone?: JsonNullableString;
  profileVisibility?: JsonNullableProfileVisibility;
};
export type UnMuteUserRequest = {
  reason: string;
};
export type UpdateThreadTypeRequest = {
  threadType:
    "DISCUSSION" | "QUESTION" | "CRISIS_SUPPORT" | "PEER_REVIEW" | "POLL";
};
export type LockThreadRequest = {
  reason: string;
  durationHours?: number;
};
export type AddContentWarningRequest = {
  contentWarningType:
    | "NONE"
    | "SELF_HARM"
    | "SUICIDE"
    | "TRAUMA"
    | "ABUSE"
    | "VIOLENCE"
    | "SUBSTANCE_USE"
    | "EATING_DISORDERS";
  contentWarningCustomText?: string;
};
export type ResolveReportRequest = {
  actionTaken:
    | "POST_DELETED"
    | "POST_EDITED"
    | "POST_FLAGGED"
    | "POST_CONTENT_WARNING_ADDED"
    | "POST_RESTORED"
    | "POST_PERMANENTLY_DELETED"
    | "VIEW_DELETED_POSTS"
    | "THREAD_LOCKED"
    | "THREAD_UNLOCKED"
    | "THREAD_SOFT_DELETED"
    | "THREAD_DELETED"
    | "THREAD_RESTORED"
    | "THREAD_MOVED"
    | "THREAD_MERGED"
    | "THREAD_SPLIT"
    | "THREAD_ARCHIVED"
    | "THREAD_UNARCHIVED"
    | "THREAD_FEATURED"
    | "THREAD_UNFEATURED"
    | "THREAD_TYPE_CHANGED"
    | "THREAD_STICKY_TOGGLED"
    | "THREAD_METADATA_EDITED"
    | "THREAD_CONTENT_WARNING_ADDED"
    | "THREAD_PERMANENTLY_DELETED"
    | "VIEW_DELETED_THREADS"
    | "THREAD_BEST_ANSWER_SET"
    | "THREAD_BEST_ANSWER_CLEARED"
    | "CATEGORY_CREATED"
    | "CATEGORY_UPDATED"
    | "CATEGORY_SOFT_DELETED"
    | "CATEGORY_REACTIVATED"
    | "CATEGORY_PURGED"
    | "CATEGORY_VIEW_INACTIVE"
    | "CATEGORY_ACCESS_CHANGED"
    | "CATEGORY_PURGE_OLD"
    | "CATEGORY_TAG_CREATED"
    | "CATEGORY_TAG_UPDATED"
    | "CATEGORY_TAG_DELETED"
    | "CATEGORY_TAG_ASSIGNED"
    | "CATEGORY_TAG_UNASSIGNED"
    | "CATEGORY_TAG_REPLACED"
    | "USER_WARNED"
    | "USER_MUTED"
    | "USER_UNMUTED"
    | "USER_SUSPENDED"
    | "USER_UNSUSPENDED"
    | "USER_BANNED"
    | "USER_UNBANNED"
    | "USER_REPUTATION_ADJUSTED"
    | "USER_VIEW_INACTIVE"
    | "USER_VIEW_DELETED"
    | "USER_PURGE"
    | "USER_REACTIVATE"
    | "USER_DEMOTED"
    | "USER_ACCOUNT_DISABLED"
    | "USER_ACCOUNT_ENABLED"
    | "REPORT_ASSIGNED"
    | "REPORT_ESCALATED"
    | "REPORT_ACTIONED"
    | "REPORT_DISMISSED"
    | "REPORT_DETAILS_UPDATED"
    | "BULK_ACTION";
  actionTakenDetails: string;
  resolutionNotes?: string;
};
export type EscalateReportRequest = {
  reason: string;
  resolutionNotes?: string;
};
export type DismissReportRequest = {
  reasonCode:
    | "FALSE_POSITIVE"
    | "NO_VIOLATION"
    | "ALREADY_HANDLED"
    | "CONTENT_GONE"
    | "INSUFFICIENT_EVIDENCE"
    | "USER_EDUCATED"
    | "DUPLICATE_REPORT"
    | "ALLOWED_CONTENT"
    | "PROTECTED_CONTENT";
  details: string;
  resolutionNotes?: string;
};
export type UpdateReportDetailsRequest = {
  severity?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  resolutionNotes?: string;
  actionTaken?:
    | "POST_DELETED"
    | "POST_EDITED"
    | "POST_FLAGGED"
    | "POST_CONTENT_WARNING_ADDED"
    | "POST_RESTORED"
    | "POST_PERMANENTLY_DELETED"
    | "VIEW_DELETED_POSTS"
    | "THREAD_LOCKED"
    | "THREAD_UNLOCKED"
    | "THREAD_SOFT_DELETED"
    | "THREAD_DELETED"
    | "THREAD_RESTORED"
    | "THREAD_MOVED"
    | "THREAD_MERGED"
    | "THREAD_SPLIT"
    | "THREAD_ARCHIVED"
    | "THREAD_UNARCHIVED"
    | "THREAD_FEATURED"
    | "THREAD_UNFEATURED"
    | "THREAD_TYPE_CHANGED"
    | "THREAD_STICKY_TOGGLED"
    | "THREAD_METADATA_EDITED"
    | "THREAD_CONTENT_WARNING_ADDED"
    | "THREAD_PERMANENTLY_DELETED"
    | "VIEW_DELETED_THREADS"
    | "THREAD_BEST_ANSWER_SET"
    | "THREAD_BEST_ANSWER_CLEARED"
    | "CATEGORY_CREATED"
    | "CATEGORY_UPDATED"
    | "CATEGORY_SOFT_DELETED"
    | "CATEGORY_REACTIVATED"
    | "CATEGORY_PURGED"
    | "CATEGORY_VIEW_INACTIVE"
    | "CATEGORY_ACCESS_CHANGED"
    | "CATEGORY_PURGE_OLD"
    | "CATEGORY_TAG_CREATED"
    | "CATEGORY_TAG_UPDATED"
    | "CATEGORY_TAG_DELETED"
    | "CATEGORY_TAG_ASSIGNED"
    | "CATEGORY_TAG_UNASSIGNED"
    | "CATEGORY_TAG_REPLACED"
    | "USER_WARNED"
    | "USER_MUTED"
    | "USER_UNMUTED"
    | "USER_SUSPENDED"
    | "USER_UNSUSPENDED"
    | "USER_BANNED"
    | "USER_UNBANNED"
    | "USER_REPUTATION_ADJUSTED"
    | "USER_VIEW_INACTIVE"
    | "USER_VIEW_DELETED"
    | "USER_PURGE"
    | "USER_REACTIVATE"
    | "USER_DEMOTED"
    | "USER_ACCOUNT_DISABLED"
    | "USER_ACCOUNT_ENABLED"
    | "REPORT_ASSIGNED"
    | "REPORT_ESCALATED"
    | "REPORT_ACTIONED"
    | "REPORT_DISMISSED"
    | "REPORT_DETAILS_UPDATED"
    | "BULK_ACTION";
  actionTakenDetails?: string;
};
export type AdminUserDetailsDtoUserResponse = {
  type?: "SYNCED" | "PENDING";
  result?: UserResponse;
  currentGroup?:
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL";
  available?: GroupsAndActions;
  recentHistory?: UserHistoryEntry[];
  guidelines?: string;
};
export type StandardSuccessResponseAdminUserDetailsDtoUserResponse = {
  success?: boolean;
  message?: string;
  data?: AdminUserDetailsDtoUserResponse;
  timestamp?: string;
};
export type GroupChange = {
  group:
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL";
  reasonKey?:
    | "EXCEPTIONAL_CONTRIBUTION"
    | "TRUSTED_ESTABLISHED"
    | "PROFESSIONAL_CREDENTIALS"
    | "MODERATOR_NOMINATION"
    | "COMMUNITY_BUILDER"
    | "MENTORSHIP"
    | "CONSISTENT_CONTRIBUTIONS"
    | "LEADERSHIP_QUALITIES"
    | "ADMIN_APPOINTMENT"
    | "ADMIN_PROMOTION"
    | "PEER_SUPPORT_EXCELLENCE"
    | "SAFETY_ADVOCATE"
    | "POLICY_VIOLATION"
    | "INACTIVITY"
    | "REQUESTED_DEMOTION"
    | "CODE_OF_CONDUCT_VIOLATION"
    | "ROLE_MISMATCH"
    | "TEMPORARY_STEP_DOWN"
    | "TEMP_SUSPENSION"
    | "SECURITY_CONCERN"
    | "USER_REQUEST_DISABLE"
    | "DUPLICATE_ACCOUNT"
    | "SAFETY_CONCERN"
    | "ANONYMIZED_RETAINED"
    | "ADMIN_MANUAL_LOCK"
    | "ACCOUNT_RECOVERY"
    | "SUSPENSION_LIFTED"
    | "ACTION_REVERSED"
    | "USER_REQUEST_ENABLE"
    | "READY_TO_RETURN"
    | "ADMIN_CORRECTION"
    | "PENDING_TRACK_CHANGED"
    | "ROLE_REALIGNMENT"
    | "SYSTEM_MIGRATION"
    | "ERROR_CORRECTION"
    | "INVITE_EXPIRED"
    | "EMAIL_BOUNCED"
    | "USER_REQUEST_RESEND"
    | "ADMIN_CORRECTION_REISSUE"
    | "EMAIL_UPDATED"
    | "INVITE_CANCELLED"
    | "USER_REQUEST_REVOKE"
    | "DUPLICATE_INVITE"
    | "POLICY_VIOLATION_INVITE"
    | "USER_NO_LONGER_INTERESTED"
    | "USER_REQUEST_PAUSE"
    | "SYSTEM_AUTO";
  customReason?: string;
};
export type EnabledChange = {
  isEnabled: boolean;
  reasonKey?:
    | "EXCEPTIONAL_CONTRIBUTION"
    | "TRUSTED_ESTABLISHED"
    | "PROFESSIONAL_CREDENTIALS"
    | "MODERATOR_NOMINATION"
    | "COMMUNITY_BUILDER"
    | "MENTORSHIP"
    | "CONSISTENT_CONTRIBUTIONS"
    | "LEADERSHIP_QUALITIES"
    | "ADMIN_APPOINTMENT"
    | "ADMIN_PROMOTION"
    | "PEER_SUPPORT_EXCELLENCE"
    | "SAFETY_ADVOCATE"
    | "POLICY_VIOLATION"
    | "INACTIVITY"
    | "REQUESTED_DEMOTION"
    | "CODE_OF_CONDUCT_VIOLATION"
    | "ROLE_MISMATCH"
    | "TEMPORARY_STEP_DOWN"
    | "TEMP_SUSPENSION"
    | "SECURITY_CONCERN"
    | "USER_REQUEST_DISABLE"
    | "DUPLICATE_ACCOUNT"
    | "SAFETY_CONCERN"
    | "ANONYMIZED_RETAINED"
    | "ADMIN_MANUAL_LOCK"
    | "ACCOUNT_RECOVERY"
    | "SUSPENSION_LIFTED"
    | "ACTION_REVERSED"
    | "USER_REQUEST_ENABLE"
    | "READY_TO_RETURN"
    | "ADMIN_CORRECTION"
    | "PENDING_TRACK_CHANGED"
    | "ROLE_REALIGNMENT"
    | "SYSTEM_MIGRATION"
    | "ERROR_CORRECTION"
    | "INVITE_EXPIRED"
    | "EMAIL_BOUNCED"
    | "USER_REQUEST_RESEND"
    | "ADMIN_CORRECTION_REISSUE"
    | "EMAIL_UPDATED"
    | "INVITE_CANCELLED"
    | "USER_REQUEST_REVOKE"
    | "DUPLICATE_INVITE"
    | "POLICY_VIOLATION_INVITE"
    | "USER_NO_LONGER_INTERESTED"
    | "USER_REQUEST_PAUSE"
    | "SYSTEM_AUTO";
  customReason?: string;
};
export type AdminUpdateUserRequest = {
  groupChange?: GroupChange;
  enabledChange?: EnabledChange;
};
export type UnSuspendRequest = {
  reason: string;
};
export type PendingAdminInviteResponse = {
  userId?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  groups?: EnumDetailResponse[];
  invitedBy?: UserDetails;
  dateCreated?: string;
  updatedAt?: string;
  currentStage?: EnumDetailResponse;
  expiresAt?: string;
  enabled?: boolean;
  expired?: boolean;
  emailVerified?: boolean;
  eligibleForPurge?: boolean;
};
export type AdminUserDetailsDtoPendingAdminInviteResponse = {
  type?: "SYNCED" | "PENDING";
  result?: PendingAdminInviteResponse;
  currentGroup?:
    | "MEMBERS"
    | "MODERATORS"
    | "ADMINISTRATORS"
    | "SUPER_ADMINISTRATORS"
    | "MEMBERS_NEW"
    | "MEMBERS_ACTIVE"
    | "MEMBERS_TRUSTED"
    | "MODERATORS_PEER"
    | "MODERATORS_PROFESSIONAL";
  available?: GroupsAndActions;
  recentHistory?: UserHistoryEntry[];
  guidelines?: string;
};
export type StandardSuccessResponseAdminUserDetailsDtoPendingAdminInviteResponse =
  {
    success?: boolean;
    message?: string;
    data?: AdminUserDetailsDtoPendingAdminInviteResponse;
    timestamp?: string;
  };
export type OperationResponsePendingAdminInviteResponse = {
  result?: PendingAdminInviteResponse;
  available?: GroupsAndActions;
  context?: EnumDetailResponse;
  guidelines?: string;
  recentHistory?: UserHistoryEntry[];
};
export type StandardSuccessResponseOperationResponsePendingAdminInviteResponse =
  {
    success?: boolean;
    message?: string;
    data?: OperationResponsePendingAdminInviteResponse;
    timestamp?: string;
  };
export type UpdatePendingAdminInviteRequest = {
  groupChange?: GroupChange;
  enabledChange?: EnabledChange;
};
export type RevokeInvitationRequest = {
  reasonKey?:
    | "EXCEPTIONAL_CONTRIBUTION"
    | "TRUSTED_ESTABLISHED"
    | "PROFESSIONAL_CREDENTIALS"
    | "MODERATOR_NOMINATION"
    | "COMMUNITY_BUILDER"
    | "MENTORSHIP"
    | "CONSISTENT_CONTRIBUTIONS"
    | "LEADERSHIP_QUALITIES"
    | "ADMIN_APPOINTMENT"
    | "ADMIN_PROMOTION"
    | "PEER_SUPPORT_EXCELLENCE"
    | "SAFETY_ADVOCATE"
    | "POLICY_VIOLATION"
    | "INACTIVITY"
    | "REQUESTED_DEMOTION"
    | "CODE_OF_CONDUCT_VIOLATION"
    | "ROLE_MISMATCH"
    | "TEMPORARY_STEP_DOWN"
    | "TEMP_SUSPENSION"
    | "SECURITY_CONCERN"
    | "USER_REQUEST_DISABLE"
    | "DUPLICATE_ACCOUNT"
    | "SAFETY_CONCERN"
    | "ANONYMIZED_RETAINED"
    | "ADMIN_MANUAL_LOCK"
    | "ACCOUNT_RECOVERY"
    | "SUSPENSION_LIFTED"
    | "ACTION_REVERSED"
    | "USER_REQUEST_ENABLE"
    | "READY_TO_RETURN"
    | "ADMIN_CORRECTION"
    | "PENDING_TRACK_CHANGED"
    | "ROLE_REALIGNMENT"
    | "SYSTEM_MIGRATION"
    | "ERROR_CORRECTION"
    | "INVITE_EXPIRED"
    | "EMAIL_BOUNCED"
    | "USER_REQUEST_RESEND"
    | "ADMIN_CORRECTION_REISSUE"
    | "EMAIL_UPDATED"
    | "INVITE_CANCELLED"
    | "USER_REQUEST_REVOKE"
    | "DUPLICATE_INVITE"
    | "POLICY_VIOLATION_INVITE"
    | "USER_NO_LONGER_INTERESTED"
    | "USER_REQUEST_PAUSE"
    | "SYSTEM_AUTO";
  customReason?: string;
};
export type PaginatedResponseUserResponse = {
  content?: UserResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseUserResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseUserResponse;
  timestamp?: string;
};
export type StandardSuccessResponseListUserWarningResponse = {
  success?: boolean;
  message?: string;
  data?: UserWarningResponse[];
  timestamp?: string;
};
export type PaginatedResponseWatchThreadResponse = {
  content?: WatchThreadResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseWatchThreadResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseWatchThreadResponse;
  timestamp?: string;
};
export type StandardSuccessResponseBoolean = {
  success?: boolean;
  message?: string;
  data?: boolean;
  timestamp?: string;
};
export type StandardSuccessResponseLong = {
  success?: boolean;
  message?: string;
  data?: number;
  timestamp?: string;
};
export type PaginatedResponseUserHistoryEntry = {
  content?: UserHistoryEntry[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseUserHistoryEntry = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseUserHistoryEntry;
  timestamp?: string;
};
export type PaginatedResponseFocusCategoryResponse = {
  content?: FocusCategoryResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseFocusCategoryResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseFocusCategoryResponse;
  timestamp?: string;
};
export type PaginatedResponseUserConnectResponse = {
  content?: UserConnectResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseUserConnectResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseUserConnectResponse;
  timestamp?: string;
};
export type TimezonesResponse = {
  grouped?: {
    [key: string]: TimezoneDetails[];
  };
  flat?: TimezoneDetails[];
  Total?: number;
};
export type StandardSuccessResponseTimezonesResponse = {
  success?: boolean;
  message?: string;
  data?: TimezonesResponse;
  timestamp?: string;
};
export type GlobalSearchResult = {
  entityId?: string;
  entityType?: string;
  header?: string;
  bodyPreview?: string;
  searchScore?: number;
  last_activity_at?: string;
};
export type SortObject = {
  empty?: boolean;
  unsorted?: boolean;
  sorted?: boolean;
};
export type PageableObject = {
  offset?: number;
  sort?: SortObject;
  unpaged?: boolean;
  paged?: boolean;
  pageNumber?: number;
  pageSize?: number;
};
export type SliceGlobalSearchResult = {
  size?: number;
  content?: GlobalSearchResult[];
  number?: number;
  sort?: SortObject;
  numberOfElements?: number;
  pageable?: PageableObject;
  first?: boolean;
  last?: boolean;
  empty?: boolean;
};
export type Violation = {
  field?: string;
  message?: string;
};
export type FieldRequirement = {
  field?: string;
  required?: boolean;
  minLength?: number;
  description?: string;
};
export type OnboardingStatusResponse = {
  onboardingStage?:
    | "AWAITING_VERIFICATION"
    | "AWAITING_PASSWORD_RESET"
    | "AWAITING_PROFILE_COMPLETION";
  isSynced?: boolean;
  isPolicySatisfied?: boolean;
  violations?: Violation[];
  requirements?: FieldRequirement[];
  message?: string;
  metadata?: {
    [key: string]: object;
  };
};
export type StandardSuccessResponseOnboardingStatusResponse = {
  success?: boolean;
  message?: string;
  data?: OnboardingStatusResponse;
  timestamp?: string;
};
export type PaginatedResponseReportResponse = {
  content?: ReportResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseReportResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseReportResponse;
  timestamp?: string;
};
export type UserReportHistoryResponse = {
  userId?: string;
  totalReportsMade?: number;
  reportsUpheld?: number;
  reportsDismissed?: number;
  accuracyRate?: number;
  lastReportAt?: string;
  reportBanUntil?: string;
  reportBanReason?: string;
  createdAt?: string;
  reportBanned?: boolean;
};
export type StandardSuccessResponseUserReportHistoryResponse = {
  success?: boolean;
  message?: string;
  data?: UserReportHistoryResponse;
  timestamp?: string;
};
export type DismissalReasonTemplateResponse = {
  reasonCode?:
    | "FALSE_POSITIVE"
    | "NO_VIOLATION"
    | "ALREADY_HANDLED"
    | "CONTENT_GONE"
    | "INSUFFICIENT_EVIDENCE"
    | "USER_EDUCATED"
    | "DUPLICATE_REPORT"
    | "ALLOWED_CONTENT"
    | "PROTECTED_CONTENT";
  defaultMessage?: string;
  description?: string;
  exampleMessage?: string;
};
export type StandardSuccessResponseListDismissalReasonTemplateResponse = {
  success?: boolean;
  message?: string;
  data?: DismissalReasonTemplateResponse[];
  timestamp?: string;
};
export type ModerationActionTemplateResponse = {
  actionType?:
    | "POST_DELETED"
    | "POST_EDITED"
    | "POST_FLAGGED"
    | "POST_CONTENT_WARNING_ADDED"
    | "POST_RESTORED"
    | "POST_PERMANENTLY_DELETED"
    | "VIEW_DELETED_POSTS"
    | "THREAD_LOCKED"
    | "THREAD_UNLOCKED"
    | "THREAD_SOFT_DELETED"
    | "THREAD_DELETED"
    | "THREAD_RESTORED"
    | "THREAD_MOVED"
    | "THREAD_MERGED"
    | "THREAD_SPLIT"
    | "THREAD_ARCHIVED"
    | "THREAD_UNARCHIVED"
    | "THREAD_FEATURED"
    | "THREAD_UNFEATURED"
    | "THREAD_TYPE_CHANGED"
    | "THREAD_STICKY_TOGGLED"
    | "THREAD_METADATA_EDITED"
    | "THREAD_CONTENT_WARNING_ADDED"
    | "THREAD_PERMANENTLY_DELETED"
    | "VIEW_DELETED_THREADS"
    | "THREAD_BEST_ANSWER_SET"
    | "THREAD_BEST_ANSWER_CLEARED"
    | "CATEGORY_CREATED"
    | "CATEGORY_UPDATED"
    | "CATEGORY_SOFT_DELETED"
    | "CATEGORY_REACTIVATED"
    | "CATEGORY_PURGED"
    | "CATEGORY_VIEW_INACTIVE"
    | "CATEGORY_ACCESS_CHANGED"
    | "CATEGORY_PURGE_OLD"
    | "CATEGORY_TAG_CREATED"
    | "CATEGORY_TAG_UPDATED"
    | "CATEGORY_TAG_DELETED"
    | "CATEGORY_TAG_ASSIGNED"
    | "CATEGORY_TAG_UNASSIGNED"
    | "CATEGORY_TAG_REPLACED"
    | "USER_WARNED"
    | "USER_MUTED"
    | "USER_UNMUTED"
    | "USER_SUSPENDED"
    | "USER_UNSUSPENDED"
    | "USER_BANNED"
    | "USER_UNBANNED"
    | "USER_REPUTATION_ADJUSTED"
    | "USER_VIEW_INACTIVE"
    | "USER_VIEW_DELETED"
    | "USER_PURGE"
    | "USER_REACTIVATE"
    | "USER_DEMOTED"
    | "USER_ACCOUNT_DISABLED"
    | "USER_ACCOUNT_ENABLED"
    | "REPORT_ASSIGNED"
    | "REPORT_ESCALATED"
    | "REPORT_ACTIONED"
    | "REPORT_DISMISSED"
    | "REPORT_DETAILS_UPDATED"
    | "BULK_ACTION";
  defaultMessage?: string;
  description?: string;
  exampleMessage?: string;
};
export type StandardSuccessResponseListModerationActionTemplateResponse = {
  success?: boolean;
  message?: string;
  data?: ModerationActionTemplateResponse[];
  timestamp?: string;
};
export type ThreadTypeDefinitionEntity = {
  threadType?:
    "DISCUSSION" | "QUESTION" | "CRISIS_SUPPORT" | "PEER_REVIEW" | "POLL";
  displayName?: string;
  description?: string;
  iconHint?: string;
  example?: string;
};
export type StandardSuccessResponseListThreadTypeDefinitionEntity = {
  success?: boolean;
  message?: string;
  data?: ThreadTypeDefinitionEntity[];
  timestamp?: string;
};
export type ThreadStatusDefinitionEntity = {
  threadStatus?: "OPEN" | "RESOLVED" | "CLOSED" | "ARCHIVED";
  displayName?: string;
  description?: string;
  userVisible?: boolean;
};
export type StandardSuccessResponseListThreadStatusDefinitionEntity = {
  success?: boolean;
  message?: string;
  data?: ThreadStatusDefinitionEntity[];
  timestamp?: string;
};
export type PaginatedResponseCategoryTagResponse = {
  content?: CategoryTagResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseCategoryTagResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseCategoryTagResponse;
  timestamp?: string;
};
export type StandardSuccessResponseListCategoryTagResponse = {
  success?: boolean;
  message?: string;
  data?: CategoryTagResponse[];
  timestamp?: string;
};
export type ReactionDefinitionResponse = {
  reactionType?:
    | "UPVOTE"
    | "HELPFUL"
    | "SUPPORTIVE"
    | "INSIGHTFUL"
    | "HUGS"
    | "RELATABLE"
    | "BRAVE"
    | "HOPE";
  displayName?: string;
  iconClass?: string;
  description?: string;
  sortOrder?: number;
};
export type StandardSuccessResponseListReactionDefinitionResponse = {
  success?: boolean;
  message?: string;
  data?: ReactionDefinitionResponse[];
  timestamp?: string;
};
export type ReportTemplateResponse = {
  id?: string;
  reportCategory?:
    | "SPAM"
    | "HARASSMENT"
    | "SELF_HARM"
    | "SUICIDE"
    | "VIOLENCE"
    | "MISINFORMATION"
    | "PRIVACY_VIOLATION"
    | "INAPPROPRIATE"
    | "OTHER";
  templateText?: string;
  requiresDetails?: boolean;
  autoSeverity?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  displayOrder?: number;
};
export type StandardSuccessResponseListReportTemplateResponse = {
  success?: boolean;
  message?: string;
  data?: ReportTemplateResponse[];
  timestamp?: string;
};
export type PaginatedResponseCategoryResponse = {
  content?: CategoryResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponseCategoryResponse = {
  success?: boolean;
  message?: string;
  data?: PaginatedResponseCategoryResponse;
  timestamp?: string;
};
export type StandardSuccessResponseListCategoryResponse = {
  success?: boolean;
  message?: string;
  data?: CategoryResponse[];
  timestamp?: string;
};
export type CategoryHierarchyDto = {
  category?: CategoryResponse;
  children?: CategoryResponse[];
  tags?: CategoryTagResponse[];
};
export type StandardSuccessResponseListCategoryHierarchyDto = {
  success?: boolean;
  message?: string;
  data?: CategoryHierarchyDto[];
  timestamp?: string;
};
export type DocumentMetadata = {
  slug?: string;
  displayName?: string;
  description?: string;
};
export type StandardSuccessResponseListDocumentMetadata = {
  success?: boolean;
  message?: string;
  data?: DocumentMetadata[];
  timestamp?: string;
};
export type StandardSuccessResponseString = {
  success?: boolean;
  message?: string;
  data?: string;
  timestamp?: string;
};
export type RestrictionDetails = {
  type?: string;
  reason?: string;
  expiresAt?: string;
  humanReadableExpiry?: string;
  imposedBy?: string;
};
export type UserStatusResponse = {
  canAccess?: boolean;
  message?: string;
  redirectUrl?: string;
  restriction?: RestrictionDetails;
};
export type StandardSuccessResponseUserStatusResponse = {
  success?: boolean;
  message?: string;
  data?: UserStatusResponse;
  timestamp?: string;
};
export type PendingActionsResponse = {
  identifier?: string;
  requiredActions?: string[];
  instructions?: string[];
};
export type StandardSuccessResponsePendingActionsResponse = {
  success?: boolean;
  message?: string;
  data?: PendingActionsResponse;
  timestamp?: string;
};
export type StandardSuccessResponseListUserHistoryEntry = {
  success?: boolean;
  message?: string;
  data?: UserHistoryEntry[];
  timestamp?: string;
};
export type PaginatedResponsePendingAdminInviteResponse = {
  content?: PendingAdminInviteResponse[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  filters?: FilterMetadataObject;
  lastPage?: boolean;
};
export type StandardSuccessResponsePaginatedResponsePendingAdminInviteResponse =
  {
    success?: boolean;
    message?: string;
    data?: PaginatedResponsePendingAdminInviteResponse;
    timestamp?: string;
  };
export type StandardSuccessResponseListAssignableGroup = {
  success?: boolean;
  message?: string;
  data?: AssignableGroup[];
  timestamp?: string;
};
export type UserAuditReasonDefinitionGroupedDto = {
  actionType?:
    | "CREATED"
    | "SYNCED"
    | "PROMOTED"
    | "DEMOTED"
    | "GROUP_CHANGED"
    | "ENABLED"
    | "DISABLED"
    | "INVITE_REISSUED"
    | "INVITE_REVOKED";
  actionDisplayName?: string;
  reasons?: UserAuditReasonDefinitionDto[];
};
export type StandardSuccessResponseListUserAuditReasonDefinitionGroupedDto = {
  success?: boolean;
  message?: string;
  data?: UserAuditReasonDefinitionGroupedDto[];
  timestamp?: string;
};
export type StandardSuccessResponseListAvailableAction = {
  success?: boolean;
  message?: string;
  data?: AvailableAction[];
  timestamp?: string;
};
export type StandardSuccessResponseMapStringLong = {
  success?: boolean;
  message?: string;
  data?: {
    [key: string]: number;
  };
  timestamp?: string;
};
export type SlugGenerationResponse = {
  slug?: string;
  available?: boolean;
};
export type StandardSuccessResponseSlugGenerationResponse = {
  success?: boolean;
  message?: string;
  data?: SlugGenerationResponse;
  timestamp?: string;
};
export type UnbanRequest = {
  reason: string;
};
export type RemoveTagFromCategories = {
  categoryIds: string[];
};
export const {
  useGetThreadQuery,
  useUpdateOwnThreadMutation,
  useSoftOwnDeleteThreadMutation,
  useGetPostQuery,
  useUpdateOwnPostMutation,
  useDeleteOwnPostMutation,
  useUpdateTagMutation,
  useUpdateCategoryMutation,
  useSoftDeleteCategoryMutation,
  useReactivateCategoryMutation,
  useWatchThreadMutation,
  useUnwatchThreadMutation,
  useResetPasswordMutation,
  useRegisterUserMutation,
  useReactivateAccountMutation,
  useAddFocusCategoryMutation,
  useRemoveFocusCategoryMutation,
  useRequestConnectionMutation,
  useAcceptConnectionMutation,
  useGetMyBookmarksQuery,
  useAddBookmarkMutation,
  useWarnUserMutation,
  useMuteUserMutation,
  useSplitThreadMutation,
  useMergeThreadsMutation,
  useRestorePostMutation,
  useGetAllThreadsQuery,
  useCreateThreadMutation,
  useSetBestAnswerAsOriginalPosterMutation,
  useGetAllPostsQuery,
  useCreatePostMutation,
  useGetPostReactionsQuery,
  useAddPostReactionsMutation,
  useRemovePostReactionMutation,
  useCreateUserReportMutation,
  useCreateThreadReportMutation,
  useCreatePostReportMutation,
  useVerifyMutation,
  useRequestNewVerificationLinkMutation,
  useRefreshMutation,
  useVerifyMfaMutation,
  useRecoverWithBackupCodeMutation,
  useLogoutUserMutation,
  useLoginMutation,
  useInitiateForgotPasswordMutation,
  useCompleteForgotPasswordMutation,
  useSuspendUserMutation,
  useBanUserMutation,
  useAdministrativeCorrectionMutation,
  usePurgeExpiredAccountsMutation,
  useReissueInvitationMutation,
  useCreateUserAsAdminMutation,
  useSetupMfaMutation,
  useConfirmMfaMutation,
  useCreateTagMutation,
  useDeleteTagsMutation,
  useAssignTagToCategoriesMutation,
  useCreateCategoryMutation,
  useAcknowledgeWarningMutation,
  useSoftDeleteUserMutation,
  useUpdateUserProfileMutation,
  useCompleteOnboardingMutation,
  useUnmuteUserMutation,
  useDeactivateWarningMutation,
  useUnlockThreadMutation,
  useUnArchiveThreadMutation,
  useUpdateThreadTypeMutation,
  useToggleStickyMutation,
  useRestoreThreadMutation,
  useMoveThreadMutation,
  useLockThreadMutation,
  useToggleFeaturedMutation,
  useAddThreadContentWarningMutation,
  useSetBestAnswerMutation,
  useArchiveThreadMutation,
  useAddContentWarningMutation,
  useResolveReportMutation,
  useEscalateReportMutation,
  useDismissReportMutation,
  useUpdatedReportDetailsMutation,
  useAssignReportMutation,
  useGetUserDetailsQuery,
  useUpdateUserAsAdminMutation,
  useUnsuspendUserMutation,
  useGetPendingInviteDetailsQuery,
  useUpdatePendingInviteMutation,
  useRevokeInvitationMutation,
  useGetActiveUsersQuery,
  useGetUserQuery,
  useGetUserWarningsQuery,
  useGetUserActiveWarningCountQuery,
  useGetUserSuspendStatusQuery,
  useGetUserMuteStatusQuery,
  useGetUserBanStatusQuery,
  useGetWatchThreadsQuery,
  useIsWatchingThreadQuery,
  useGetWatchThreadsCountQuery,
  useGetMyHistoryQuery,
  useGetFocusCategoriesQuery,
  useIsCategoryFocusedQuery,
  useGetFocusCategoriesCountQuery,
  useGetMyConnectionsQuery,
  useAreConnectedQuery,
  useGetMyPendingRequestsQuery,
  useGetPendingRequestsCountQuery,
  useGetMyConnectionCountQuery,
  useIsBookmarkedQuery,
  useGetBookmarkCountByUserIdQuery,
  useGetTimezonesQuery,
  useGetUserInfoQuery,
  useGetAdminContentQuery,
  useGlobalSearchQuery,
  useModeratorResourceQuery,
  useMemberResourceQuery,
  useForumTopicsQuery,
  useAdminResourceQuery,
  useGetOnboardingStatusQuery,
  useGetAllReportsQuery,
  useGetReportQuery,
  useGetUserReportHistoryQuery,
  useGetDismissalReasonTemplatesQuery,
  useGetModeratorActionTemplatesQuery,
  useGetThreadTypesQuery,
  useGetThreadStatusesQuery,
  useGetAllTagsQuery,
  useGetTagByIdQuery,
  useGetTagsForCategoryQuery,
  useGetTagBySlugQuery,
  useGetReactionDefinitionsQuery,
  useGetOwnReportsQuery,
  useGetReport1Query,
  useGetReportTemplatesQuery,
  useGetReportTemplatesByCategoryQuery,
  useGetOwnReportHistoryQuery,
  useGetActiveCategoriesQuery,
  useGetChildCategoriesQuery,
  useGetCategoryByIdQuery,
  useGetCategoryBySlugQuery,
  useGetRootCategoriesQuery,
  useGetCategoryHierarchyQuery,
  useListDocumentsQuery,
  useGetDocumentQuery,
  useGetUserStatusQuery,
  useGetPendingActionsQuery,
  useGetAllUsersQuery,
  useGetUserHistoryQuery,
  useGetPendingInvitesQuery,
  useGetUserHistoryPaginatedQuery,
  useGetAssignableGroupsQuery,
  useGetReasonDefinitionsQuery,
  useGetAvailableActionsQuery,
  useGetInactiveCountQuery,
  useGenerateSlugQuery,
  useGetAllCategoriesQuery,
  useTerminateConnectionMutation,
  useDeclineConnectionMutation,
  useRemoveBookmarkMutation,
  useSoftDeleteThreadMutation,
  useClearBestAnswerMutation,
  useSoftDeleteAnyPostMutation,
  useUnbanUserMutation,
  usePermanentlyDeleteThreadMutation,
  useRemoveTagFromCategoriesMutation,
  usePermanentlyDeletePostMutation,
  usePurgeCategoryMutation,
  usePurgeOldCategoriesMutation,
} = injectedRtkApi;
