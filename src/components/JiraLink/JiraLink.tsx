/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2021 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  All information contained herein is, and remains
 * the property of Adobe and its suppliers, if any. The intellectual
 * and technical concepts contained herein are proprietary to Adobe
 * and its suppliers and are protected by all applicable intellectual
 * property laws, including trade secret and copyright laws.
 * Dissemination of this information or reproduction of this material
 * is strictly forbidden unless prior written permission is obtained
 * from Adobe.
 **************************************************************************/
import Link from "@torq-native/react-spectrum/Link";

type JiraLinkProps = {
  jiraID: string;
};

export const JiraLink = (props: JiraLinkProps) => {
  const { jiraID } = props;
  const jiraURL = "https://jira.corp.adobe.com/browse/" + jiraID;
  return <Link href={jiraURL}>{jiraID}</Link>;
};

export default JiraLink;
