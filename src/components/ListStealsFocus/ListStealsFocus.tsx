/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2020 Adobe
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
import { List, ListItem } from "@torq-native/react-spectrum/List";
import Textfield from "@torq-native/react-spectrum/Textfield";
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";

export default class ListStealsFocus extends Component<any, any> {
  handleOnMouseEnter = (e) => {
    console.log("On Mouse Enter event", e);
  };

  render() {
    return (
      <div>
        <h1>
          List steals focus from TextField on mouse hover :{" "}
          {<JiraLink jiraID="DVAPR-4227592" />} /{" "}
          {<JiraLink jiraID="UXP-16078" />}
        </h1>
        This bug has been marked "works as designed" by UXP Team. Export
        Settings extension no longer has this problem, List was converted to
        SideNav control.
        <br />
        Click into the TextField to give it focus, then move your mouse over the
        list items.
        <br />
        <List aria-label="List" onMouseEnter={this.handleOnMouseEnter}>
          <ListItem>This List provides an "onMouseEnter" handler</ListItem>
          <ListItem>focus is still taken from Textfield</ListItem>
        </List>
        <br />
        <Textfield />
        <br />
        <List aria-label="List">
          <ListItem>ListItem 1</ListItem>
          <ListItem>ListItem 2</ListItem>
          <ListItem>ListItem 3</ListItem>
        </List>
      </div>
    );
  }
}
