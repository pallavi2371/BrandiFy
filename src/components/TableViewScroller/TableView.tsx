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

import ListDataSource from "@torq-native/react-spectrum/ListDataSource";
import { TableView } from "@torq-native/react-spectrum/TableView";
import React from "react";
import JiraLink from "../JiraLink/JiraLink";
import { COLUMNS, DATA } from "./TableData";

interface data {
  id: number;
  selectedClips: string;
  oldValue: string;
  modifiedValue: string;
}

class TableDS extends ListDataSource {
  data: data[];
  constructor(data = DATA) {
    super();
    this.data = data;
  }

  load(sortDescriptor) {
    let data = this.data.slice();
    if (sortDescriptor) {
      data.sort((a, b) =>
        a[sortDescriptor.column.key] < b[sortDescriptor.column.key]
          ? -sortDescriptor.direction
          : sortDescriptor.direction
      );
    }
    return data;
  }
}

var ds = new TableDS();

const renderCell = (column, data) => {
  return <span>{"" + data[column.key]}</span>;
};

const TableViewer = () => {
  return (
    <React.Fragment>
      <h1>
        {<JiraLink jiraID="DVADR-4190380" />} - The scrolling mechanism in a
        table view component doesn't work in UXP
      </h1>
      Repro Steps: <br /> Try to scroll up or down the table in UXP
      <br />
      <br />
      <div style={{ height: "300px" }}>
        <TableView
          columns={COLUMNS}
          allowsSelection={false}
          dataSource={ds}
          renderCell={renderCell}
        />
      </div>
    </React.Fragment>
  );
};

export default TableViewer;
