/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2019 Adobe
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

export class Time {
  seconds: number;
  ticks: string;
}

export class ProjectItem {
  name: string;
  nodeId: string;
  treePath: string;
  type: ProjectItemType;
}

export enum ProjectItemType {
  CLIP = 1,
  BIN = 2,
  ROOT = 3,
  FILE = 4,
}
