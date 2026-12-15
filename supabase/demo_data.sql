-- Data import (demo seed). Replaces the rows of every crewdb table. Run AFTER setup.sql.
set client_min_messages = warning;
begin;
delete from crewdb.master_schedule;
insert into crewdb.master_schedule ("Game Code", "Date", "Day of the Week", "Time (Game / Tip)", "On-Air Time (if different)", "Sport", "Opponent", "Game", "Team TRI", "Venue", "NETWORK", "SPECIALS", "Broadcast Crew", "On-Site Crew", "Videoboard Crew", "Broadcast Control Room", "Videoboard Control Room", "Encoder", "Audio", "Cameras", "RF?", "Locked", "Locked By", "Locked At", "Copied From Game", "Notes") values
  ('EVENT_vs_SUMGRAD1', '8/15/26', 'Saturday', '9:30 AM', '', 'Event', 'Summer commencement AM', '1', '', 'McLane Stadium', 'Videoboard Only', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', ''),
  ('EVENT_vs_SUMGRAD2', '8/15/26', 'Saturday', '2:30 PM', '', 'Event', 'Summer commencement PM', '1', 'SUMGRAD2', 'McLane Stadium', 'Videoboard Only', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_TA&M_EXH', '8/16/26', 'Sunday', '6:00 PM', '', 'Volleyball', 'Texas A&M', '1', 'TA&M', 'Ferrell Center', 'ESPN+', '', 'N', 'Y', 'Y', '', 'PCR C', '', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_TA&M', '8/16/26', 'Sunday', '7:30 PM', '', 'Soccer', 'Texas A&M', '1', 'TA&M', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_UTSA_EXH', '8/22/26', 'Saturday', '2:00 PM', '', 'Volleyball', 'UTSA', '1', 'UTSA', 'Ferrell Center', 'ESPN+', '', 'N', 'Y', 'Y', '', 'PCR C', '', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_TXST', '8/23/26', 'Sunday', '7:30 PM', '', 'Soccer', 'Texas State', '1', 'TXST', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('EVENT_0825', '8/25/26', 'Tuesday', '11:00 AM', '', 'Event', '', '1', '', 'McLane Stadium', 'ESPN+', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_PEPP', '8/30/26', 'Sunday', '7:00 PM', '', 'Soccer', 'Pepperdine', '1', 'PEPP', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_UNT', '9/3/26', 'Thursday', '7:00 PM', '', 'Volleyball', 'North Texas', '1', 'UNT', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_FLA', '9/5/26', 'Saturday', '1:00 PM', '', 'Volleyball', 'Florida', '1', 'FLA', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_MARQ', '9/10/26', 'Thursday', '7:00 PM', '', 'Soccer', 'Marquette', '1', 'MARQ', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('FB_vs_PV', '9/12/26', 'Saturday', '7:00 PM', '', 'Football', 'Prairie View A&M', '1', 'PV', 'McLane Stadium', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', 'PCR B', '', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_UIW', '9/16/26', 'Wednesday', '7:00 PM', '', 'Volleyball', 'Incarnate Word', '1', 'UIW', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('VB_UIW_vs_UTEP', '9/17/26', 'Thursday', '7:00 PM', '', 'Volleyball', 'Incarnate Word vs UTEP', '1', '', 'Ferrell Center', 'ESPN+', '', 'N', 'Y', 'Y', '', 'PCR C', '', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_UTEP', '9/18/26', 'Friday', '7:00 PM', '', 'Volleyball', 'UTEP', '1', 'UTEP', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('FB_vs_LT', '9/19/26', 'Saturday', '3:00 PM', '', 'Football', 'Louisiana Tech', '1', 'LT', 'McLane Stadium', 'ESPNU', '', 'Y', 'Y', 'Y', 'PCR A', 'PCR B', '', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_OKST', '9/24/26', 'Thursday', '7:00 PM', '', 'Soccer', 'Oklahoma State', '1', 'OKST', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('FB_vs_COLO', '9/26/26', 'Saturday', '11:00 AM', '', 'Football', 'Colorado', '1', 'COLO', 'McLane Stadium', 'ESPN2', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_CIN', '9/27/26', 'Sunday', '1:00 PM', '', 'Soccer', 'Cincinnati', '1', 'CIN', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_KU', '10/2/26', 'Friday', '7:00 PM', '', 'Soccer', 'Kansas', '1', 'KU', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_UCF', '10/2/26', 'Friday', '7:00 PM', '', 'Volleyball', 'UCF', '1', 'UCF', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_COLO', '10/4/26', 'Sunday', '2:00 PM', '', 'Volleyball', 'Colorado', '1', 'COLO', 'Ferrell Center', 'ESPN', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_KSU', '10/11/26', 'Sunday', '12:00 PM', '', 'Soccer', 'Kansas State', '1', 'KSU', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_ARIZ', '10/11/26', 'Sunday', '2:00 PM', '', 'Volleyball', 'Arizona', '1', 'ARIZ', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_TCU', '10/16/26', 'Friday', '7:00 PM', '', 'Soccer', 'TCU', '1', 'TCU', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('FB_vs_TCU', '10/17/26', 'Saturday', '6:00 PM', '', 'Football', 'TCU', '1', 'TCU', 'McLane Stadium', 'FS1', '', 'N', 'Y', 'Y', '', 'PCR A', '34049', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_HOU', '10/23/26', 'Friday', '7:00 PM', '', 'Volleyball', 'Houston', '1', 'HOU', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_KU', '10/25/26', 'Sunday', '2:00 PM', '', 'Volleyball', 'Kansas', '1', 'KU', 'Ferrell Center', 'ESPN', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_WA&M_EXH', '10/25/26', 'Sunday', '2:00 PM', '', 'Women''s Basketball', 'West Texas A&M', '1', 'WA&M', 'Foster Pavilion', 'Videoboard Only', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_TCU', '10/30/26', 'Friday', '7:00 PM', '', 'Volleyball', 'TCU', '1', 'TCU', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_FDU', '11/2/26', 'Monday', '6:00 PM', '', 'Women''s Basketball', 'Fairleigh Dickinson', '1', 'FDU', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_NWST', '11/2/26', 'Monday', '8:30 PM', '', 'Men''s Basketball', 'Northwestern State', '1', 'NWST', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_HOU', '11/5/26', 'Thursday', '7:00 PM', '', 'Soccer', 'Houston', '1', 'HOU', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_UCA', '11/5/26', 'Thursday', '7:00 PM', '', 'Women''s Basketball', 'Central Arkansas', '1', 'UCA', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_UAPB', '11/6/26', 'Friday', '4:00 PM', '', 'Men''s Basketball', 'Arkansas-Pine Bluff', '1', 'UAPB', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('FB_vs_ISU', '11/7/26', 'Saturday', '11:00 AM', '', 'Football', 'Iowa State', '1', 'ISU', 'McLane Stadium', 'Videoboard Only', '', 'N', 'Y', 'Y', '', 'PCR A', '34049', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_AMCC', '11/8/26', 'Sunday', '2:00 PM', '', 'Women''s Basketball', 'Texas A&M-CC', '1', 'AMCC', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_YALE', '11/10/26', 'Tuesday', '7:00 PM', '', 'Men''s Basketball', 'Yale', '1', 'YALE', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_BYU', '11/12/26', 'Thursday', '7:00 PM', '', 'Volleyball', 'BYU', '1', 'BYU', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_PV', '11/12/26', 'Thursday', '7:00 PM', '', 'Women''s Basketball', 'Prairie View A&M', '1', 'PV', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('EVENT_vs_HSFB1', '11/13/26', 'Friday', '7:30 PM', '', 'Event', 'Midway vs Duncanville', '1', 'HSFB1', 'McLane Stadium', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_ETAM', '11/15/26', 'Sunday', '2:00 PM', '', 'Women''s Basketball', 'East Texas A&M', '1', 'ETAM', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_JKST', '11/18/26', 'Wednesday', '11:00 AM', '', 'Men''s Basketball', 'Jackson State', '1', 'JKST', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_ISU', '11/20/26', 'Friday', '7:00 PM', '', 'Volleyball', 'Iowa State', '1', 'ISU', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_LAM', '11/20/26', 'Friday', '7:00 PM', '', 'Soccer', 'Lamar', '1', 'LAM', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('FB_vs_TTU', '11/21/26', 'Saturday', '2:30 PM', '', 'Football', 'Texas Tech', '1', 'TTU', 'McLane Stadium', 'Videoboard Only', '', 'N', 'Y', 'Y', '', 'PCR A', '34049', '', '', '', 'N', '', '', '', ''),
  ('VB_vs_ASU', '11/22/26', 'Sunday', '2:00 PM', '', 'Volleyball', 'Arizona State', '1', 'ASU', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_NKU', '11/22/26', 'Sunday', '2:00 PM', '', 'Women''s Basketball', 'Northern Kentucky', '1', 'NKU', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_NCAA2_1', '11/27/26', 'Friday', '4:00 PM', '', 'Soccer', 'NCAA Second Round (Game 1)', '1', 'NCAA', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_NCAA2_2', '11/27/26', 'Friday', '7:00 PM', '', 'Soccer', 'NCAA Second Round (Game 2)', '1', 'NCAA', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('SOC_vs_NCAA3', '11/30/26', 'Monday', '7:00 PM', '', 'Soccer', 'NCAA Third Round', '1', 'NCAA', 'Betty Lou Mays Field', 'ESPN+', '', 'Y', 'Y', 'N', 'PCR B', '', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_MEM', '12/5/26', 'Saturday', '11:00 AM', '', 'Men''s Basketball', 'Memphis', '1', 'MEM', 'Foster Pavilion', 'ESPN2', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_UTSA', '12/6/26', 'Sunday', '2:00 PM', '', 'Women''s Basketball', 'UTSA', '1', 'UTSA', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_TXSO', '12/9/26', 'Wednesday', '11:00 AM', '', 'Women''s Basketball', 'Texas Southern', '1', 'TXSO', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_QUE', '12/9/26', 'Wednesday', '7:00 PM', '', 'Men''s Basketball', 'Queens', '1', 'QUE', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('EVENT_vs_HSFB2', '12/11/26', 'Friday', '7:00 PM', '', 'Event', 'Almeta Crawford v Boerne', '1', 'HSFB2', 'McLane Stadium', 'ESPN+', '', 'Y', 'Y', 'Y', '', '', '', '', '', '', 'N', '', '', '', ''),
  ('EVENT_vs_HSFB3', '12/12/26', 'Saturday', '1:00 PM', '', 'Event', 'Brennan vs Katy', '1', 'HSFB3', 'McLane Stadium', 'ESPN+', '', 'Y', 'Y', 'Y', '', '', '', '', '', '', 'N', '', '', '', ''),
  ('EVENT_vs_FALLGRAD1', '12/19/26', 'Saturday', '9:30 AM', '', 'Event', 'Fall Commencement AM/PM', '1', 'FALLGRAD1', 'McLane Stadium', 'STREAM', '', 'Y', 'Y', 'Y', 'PCR C', '', '', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_COO', '12/21/26', 'Monday', '2:00 PM', '', 'Men''s Basketball', 'College of the Ozarks', '1', 'COO', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', 'MBB_vs_MEM', ''),
  ('MBB_vs_MVSU', '12/29/26', 'Tuesday', '6:00 PM', '', 'Men''s Basketball', 'Mississippi Valley State', '1', 'MVSU', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_TTU', '12/30/26', 'Wednesday', '6:00 PM', '', 'Women''s Basketball', 'Texas Tech', '1', 'TTU', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_KSU', '1/2/27', 'Saturday', '11:00 AM', '', 'Men''s Basketball', 'Kansas State', '1', 'KSU', 'Foster Pavilion', 'ESPN/2', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_BYU', '1/6/27', 'Wednesday', '7:00 PM', '', 'Women''s Basketball', 'BYU', '1', 'BYU', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_HOU', '1/10/27', 'Sunday', '4:00 PM', '', 'Men''s Basketball', 'Houston', '1', 'HOU', 'Foster Pavilion', 'ESPN/2', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_OKST', '1/16/27', 'Saturday', '1:00 PM', '', 'Men''s Basketball', 'Oklahoma State', '1', 'OKST', 'Foster Pavilion', 'ESPN2/U', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_WVU', '1/17/27', 'Sunday', '4:00 PM', '', 'Women''s Basketball', 'West Virginia', '1', 'WVU', 'Foster Pavilion', 'ESPN', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_UTAH', '1/23/27', 'Saturday', '5:00 PM', '', 'Women''s Basketball', 'Utah', '1', 'UTAH', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_COLO', '1/27/27', 'Wednesday', '7:00 PM', '', 'Men''s Basketball', 'Colorado', '1', 'COLO', 'Foster Pavilion', 'CBSSN', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_ISU', '1/30/27', 'Saturday', '3:00 PM', '', 'Women''s Basketball', 'Iowa State', '1', 'ISU', 'Foster Pavilion', 'FS1', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_CIN', '2/3/27', 'Wednesday', '7:00 PM', '', 'Women''s Basketball', 'Cincinnati', '1', 'CIN', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_UCF', '2/6/27', 'Saturday', '4:30 PM', '', 'Men''s Basketball', 'UCF', '1', 'UCF', 'Foster Pavilion', 'TNT', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', ''),
  ('A&T_vs_IONA', '2/7/27', 'Sunday', '3:00 PM', '', 'Acrobatics & Tumbling', 'Iona', '1', 'IONA', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_CIN', '2/9/27', 'Tuesday', '8:00 PM', '', 'Men''s Basketball', 'Cincinnati', '1', 'CIN', 'Foster Pavilion', 'TNT', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_KSU', '2/10/27', 'Wednesday', '7:00 PM', '', 'Women''s Basketball', 'Kansas State', '1', 'KSU', 'Foster Pavilion', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('BSB_vs_UIC1', '2/19/27', 'Friday', '4:00 PM', '', 'Baseball', 'UIC', '1', 'UIC', 'Magnolia Field at Baylor Ballpark', 'ESPN+', '', 'Y', 'Y', 'Y', '', '', '', '', '', '', 'N', '', '', '', ''),
  ('BSB_vs_UIC2', '2/19/27', 'Friday', '4:00 PM', '', 'Baseball', 'University Ilinois Chicago', '2', 'UIC', 'Magnolia Field at Baylor Ballpark', 'ESPN+', '', 'Y', 'Y', 'Y', '', '', '', '', '', '', 'N', '', '', '', ''),
  ('BSB_vs_UIC3', '2/20/27', 'Saturday', '3:00 PM', '', 'Baseball', 'University Ilinois Chicago', '3', 'UIC', 'Magnolia Field at Baylor Ballpark', 'ESPN+', '', 'Y', 'Y', 'Y', '', '', '', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_WVU', '2/20/27', 'Saturday', 'TBD', '', 'Men''s Basketball', 'West Virginia', '1', 'WVU', 'Foster Pavilion', 'ESPN2/U', '5 or 5:30 PM', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('A&T_vs_MOST', '2/20/27', 'Saturday', '3:00 PM', '', 'Acrobatics & Tumbling', 'Missouri State', '1', 'MOST', 'Ferrell Center', 'ESPN+', '', 'Y', 'Y', 'Y', 'PCR A', '', '34049', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_OKST', '2/21/27', 'Sunday', '3:00 PM', '', 'Women''s Basketball', 'Oklahoma State', '1', 'OKST', 'Foster Pavilion', 'ESPN/2', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('BSB_vs_UIC4', '2/21/27', 'Sunday', '1:00 PM', '', 'Baseball', 'University Ilinois Chicago', '4', 'UIC', 'Magnolia Field at Baylor Ballpark', 'ESPN+', '', 'Y', 'Y', 'Y', '', '', '', '', '', '', 'N', '', '', '', ''),
  ('BSB_vs_UIC5', '2/22/27', 'Monday', '1:00 PM', '', 'Baseball', 'University Ilinois Chicago', '5', 'UIC', 'Magnolia Field at Baylor Ballpark', 'ESPN+', '', 'Y', 'Y', 'Y', '', '', '', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_ISU', '2/23/27', 'Tuesday', '8:00 PM', '', 'Men''s Basketball', 'Iowa State', '1', 'ISU', 'Foster Pavilion', 'ESPN/2', '', 'Y', 'Y', 'Y', 'PCR B', 'PCR D', '224', '', '', '', 'N', '', '', '', ''),
  ('WBB_vs_TCU', '2/28/27', 'Sunday', '3:00 PM', '', 'Women''s Basketball', 'TCU', '1', 'TCU', 'Foster Pavilion', 'FS1', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', ''),
  ('MBB_vs_KU', '3/6/27', 'Saturday', '12:30 PM', '', 'Men''s Basketball', 'Kansas', '1', 'KU', 'Foster Pavilion', 'CBS', '', 'N', 'Y', 'Y', '', 'PCR D', '', '', '', '', 'N', '', '', '', '');
delete from crewdb.master_key_columns;
insert into crewdb.master_key_columns ("Column Header", "Position", "Occurrence #", "Notes") values
  ('PXP', 'Play by Play', '1', ''),
  ('Color Analyst', 'Color Analyst', '1', ''),
  ('Color Analyst 2', 'Color Analyst', '2', ''),
  ('Reporter', 'Reporter', '1', ''),
  ('TOC', 'TOC', '1', ''),
  ('Tape Lead', 'Tape Operator', '1', 'Assumed = Tape 1 – check'),
  ('Tape RO', 'Tape Operator', '2', 'Assumed = Tape 2 – check'),
  ('Director', 'Director', '1', ''),
  ('Producer', 'Producer', '1', ''),
  ('A1', 'A1', '1', ''),
  ('T-Stats', 'T Stats', '1', ''),
  ('O-Stats', 'O Stats', '1', '');
delete from crewdb.sports;
insert into crewdb.sports ("Sport Code", "Sport", "Default Venue", "Example On-Air", "Example Tip/Game Time", "Notes") values
  ('MBB', 'Men''s Basketball', 'Foster Pavilion', '11:00 AM', '11:01 AM', 'Example times only preview the Default Schedule'),
  ('WBB', 'Women''s Basketball', 'Foster Pavilion', '', '', ''),
  ('FB', 'Football', 'McLane Stadium', '', '', ''),
  ('VB', 'Volleyball', 'Ferrell Center', '', '', ''),
  ('BSB', 'Baseball', 'Magnolia Field at Baylor Ballpark', '', '', ''),
  ('SB', 'Softball', 'Getterman Stadium', '', '', ''),
  ('SOC', 'Soccer', 'Betty Lou Mays Field', '', '', ''),
  ('A&T', 'Acrobatics & Tumbling', 'Ferrell Center', '', '', ''),
  ('EVENT', 'Event', 'McLane Stadium', '', '', '');
delete from crewdb.positions;
insert into crewdb.positions ("Position", "Category", "Crew", "Counts As (if not itself)", "Label Pattern", "Trainable", "Order", "Active", "Notes") values
  ('Play by Play', 'Talent', 'On-Site', '', '', 'Y', '1', 'Y', ''),
  ('Color Analyst', 'Talent', 'On-Site', '', 'Color Analyst {n}', 'Y', '2', 'Y', ''),
  ('Reporter', 'Talent', 'On-Site', '', '', 'Y', '3', 'Y', ''),
  ('Reporter PA', 'Talent Support', 'On-Site', '', '', 'Y', '4', 'Y', ''),
  ('Producer', 'Production', 'Broadcast', '', '', 'Y', '5', 'Y', ''),
  ('Director', 'Production', 'Broadcast', '', '', 'Y', '6', 'Y', ''),
  ('TD', 'Technical', 'Broadcast', '', '', 'Y', '7', 'Y', ''),
  ('EIC', 'Engineering', 'Broadcast', '', '', 'Y', '8', 'Y', ''),
  ('PCR E3', 'Engineering', 'Broadcast', '', '', 'Y', '9', 'Y', ''),
  ('AD', 'Production', 'Broadcast', '', '', 'Y', '10', 'Y', ''),
  ('Xpression', 'Graphics', 'Broadcast', '', '', 'Y', '11', 'Y', ''),
  ('Assoc Prod', 'Production', 'Broadcast', '', '', 'Y', '12', 'Y', ''),
  ('Scorebug', 'Graphics', 'Broadcast', '', '', 'Y', '13', 'Y', ''),
  ('Tape Operator', 'Replay', 'Broadcast', '', 'Tape {n}', 'Y', '14', 'Y', ''),
  ('A1', 'Audio', 'Broadcast', '', '', 'Y', '15', 'Y', ''),
  ('Shader', 'Video', 'Broadcast', '', 'Shade{n}', 'Y', '16', 'Y', ''),
  ('Ops Producer', 'Production', 'Broadcast', '', '', 'Y', '17', 'Y', ''),
  ('Ops Prod Training', 'Production', 'Broadcast', 'Ops Producer', '', 'N', '18', 'Y', 'Training slot – counts toward Ops Producer'),
  ('TD Standby', 'Technical', 'Broadcast', 'TD', '', 'N', '19', 'Y', 'Counts toward TD'),
  ('On Site E2', 'Engineering', 'On-Site', '', '', 'Y', '20', 'Y', ''),
  ('A2/Utility', 'Audio', 'On-Site', '', '', 'Y', '21', 'Y', ''),
  ('Camera Operator', 'Camera', 'On-Site', '', 'Camera {#}', 'Y', '22', 'Y', 'Training/counts split Hard / Handheld / PTZ by the camera position''s Type'),
  ('BV Camera Operator', 'Camera', 'On-Site', 'Camera Operator', 'BV Cam {n}', 'N', '23', 'Y', 'Counts toward Camera Operator'),
  ('Utility', 'Utility', 'On-Site', '', 'Utility {n}', 'Y', '24', 'Y', ''),
  ('T Stats', 'Stats', 'On-Site', '', '', 'Y', '25', 'Y', ''),
  ('O Stats', 'Stats', 'On-Site', '', '', 'Y', '26', 'Y', ''),
  ('TOC', 'Engineering', 'On-Site', '', '', 'Y', '27', 'Y', ''),
  ('Tessera', 'Graphics', 'Videoboard', '', '', 'Y', '28', 'Y', ''),
  ('BV Producer', 'Videoboard', 'Videoboard', '', '', 'Y', '29', 'Y', ''),
  ('BV TD', 'Videoboard', 'Videoboard', '', '', 'Y', '30', 'Y', ''),
  ('BV Tape', 'Videoboard', 'Videoboard', '', 'BV Tape {n}', 'Y', '31', 'Y', ''),
  ('Xpression Shadow', 'Shadow', 'Broadcast', '', '', 'N', '32', 'Y', ''),
  ('Bug Shadow', 'Shadow', 'Broadcast', '', '', 'N', '33', 'Y', ''),
  ('Tape Shadow', 'Shadow', 'Broadcast', '', '', 'N', '34', 'Y', ''),
  ('Audio Shadow', 'Shadow', 'Broadcast', '', '', 'N', '35', 'Y', ''),
  ('Shade Shadow', 'Shadow', 'Broadcast', '', '', 'N', '36', 'Y', ''),
  ('TD Shadow', 'Shadow', 'Broadcast', '', '', 'N', '37', 'Y', ''),
  ('Director Shadow', 'Shadow', 'Broadcast', '', '', 'N', '38', 'Y', ''),
  ('Camera Shadow', 'Shadow', 'On-Site', '', 'Camera Shadow{n}', 'N', '39', 'Y', '');
delete from crewdb.camera_positions;
insert into crewdb.camera_positions ("Camera Position ID", "Venue", "Description", "Type", "Pathway to PCR", "Active", "Notes") values
  ('FP-01', 'Foster Pavilion', 'Game', 'Hard', '50'' SMPTE- SHED- JBT3XX SM 1/2- Fiber 19/20- FOSTER 1', 'Y', ''),
  ('FP-02', 'Foster Pavilion', 'Tight Follow', 'Hard', '50'' SMPTE- SHED- JBT 3xx SM 3/4- Fiber 21/22- FOSTER 2', 'Y', ''),
  ('FP-03', 'Foster Pavilion', 'Left HH (Broadcast)', 'Handheld', '150 SMPTE- JBT109 S1- SMPTE- SHED- Fiber 27/28- FOSTER 3', 'Y', ''),
  ('FP-04', 'Foster Pavilion', 'Right HH (Broadcast)', 'Handheld', '150 SMPTE- JBT110 S1- SMPTE- SHED- Fiber 29/30- FOSTER 4', 'Y', ''),
  ('FP-05', 'Foster Pavilion', 'Left Slash', 'Hard', '50'' SMPTE - SHED- JBT203 SM1/2 - Fiber 23/24- FOSTER 5', 'Y', ''),
  ('FP-06', 'Foster Pavilion', 'Right Slash', 'Hard', '50'' SMPTE - SHED- JBT204 SM1/2 - Fiber 25/26- FOSTER 6', 'Y', ''),
  ('FP-07', 'Foster Pavilion', 'Tunnel POV (JBT122)', 'Static', 'JBT122- JBT101- Rattler- SM1- VF9K 2- FS 20', 'Y', ''),
  ('FP-08', 'Foster Pavilion', 'Tunnel POV (Club AV Room)', 'Static', 'JBT 303- Club AV Room- Rattler 3- Float? -  FS 21', 'Y', ''),
  ('FP-09', 'Foster Pavilion', 'Hot Head', 'PTZ', 'MD- JBT501 SM1- 399.11 SM3- Fiber Tie 15/16- PTZ MD 3-', 'Y', ''),
  ('FP-10', 'Foster Pavilion', 'Beauty', 'PTZ', 'MD- JBT407 SM1- 399.11 SM3- Fiber Tie 13/14- PTZ MD 2-', 'Y', ''),
  ('FP-11', 'Foster Pavilion', 'Ref PTT', 'Static', '3405 IN 1- JBT 111- VF9k 3- FS 29', 'Y', ''),
  ('FP-12', 'Foster Pavilion', 'Left Behind the Glass', 'Static', 'Rattler- JBT109 OC SM2- Rattler- VF9k 6- 22', 'Y', ''),
  ('FP-13', 'Foster Pavilion', 'Right Behind the Glass', 'Static', 'Rattler- JBT110 OC SM2- Rattler- VF9k 7- FS 23', 'Y', ''),
  ('FP-14', 'Foster Pavilion', 'Left Stanchion', 'Static', 'Rattler- JBT109 OC SM1- Rattler- VF9K 8- FS 24', 'Y', ''),
  ('FP-15', 'Foster Pavilion', 'Right Stanchion', 'Static', 'Rattler- JBT110 OC SM1- Rattler- VF9k 9- FS 25', 'Y', ''),
  ('FP-16', 'Foster Pavilion', 'Announcer Snoop', 'Static', '3405 IN1- JBT103 TBL- VF9K 1- 26', 'Y', ''),
  ('FP-17', 'Foster Pavilion', 'DV Sport', 'Static', 'Feed from DV Sport- VF9K 10', 'Y', 'External feed – check Type'),
  ('FP-18', 'Foster Pavilion', 'Wireless', 'Handheld', 'Wireless Kit (BER)- Fiber Tie 19. Ant- 2 (201), 1 (126), 1 (106)', 'Y', 'Assumed Handheld – check'),
  ('FP-19', 'Foster Pavilion', 'Left Overhead PTZ', 'PTZ', 'Feed From DV Sport- VF9K 11- FS27', 'Y', 'DV Sport feed'),
  ('FP-20', 'Foster Pavilion', 'Right Overhead PTZ', 'PTZ', 'Feed From DV Sport- VF9K 12- FS 28', 'Y', 'DV Sport feed'),
  ('FP-21', 'Foster Pavilion', 'Left HH (Video Board)', 'Handheld', '150 SMPTE- JBT109 S2- SMPTE -SHED- Fiber 31/32 (CBL 8 - C 11/12) - FOSTER', 'Y', ''),
  ('FP-22', 'Foster Pavilion', 'Right HH (Video Board)', 'Handheld', '150 SMPTE- JBT110 S2- SMPTE- SHED- Fiber 33/34- (CBL 10 - C 15/16) - FOSTER', 'Y', ''),
  ('FP-23', 'Foster Pavilion', 'Tight Follow (VB)', 'Hard', '50'' SMPTE- SHED- JBT 3xx SM 5/6 - Fiber 35/36 (CBL 7 - C 9/10)- FOSTER 7', 'Y', ''),
  ('FP-24', 'Foster Pavilion', 'Ronin', 'Handheld', '', 'Y', 'Gimbal – assumed Handheld, check'),
  ('FP-25', 'Foster Pavilion', 'Press PTZ', 'PTZ', 'JBT118- BER MD- FIBER TIE 11/12- PTZ MD 1-', 'Y', ''),
  ('FP-26', 'Foster Pavilion', 'Clocks', 'Static', '', 'Y', '');
delete from crewdb.equipment;
insert into crewdb.equipment ("Camera Model", "Lens", "Notes") values
  ('GVG', '17x', ''),
  ('GVG SSMO', '22x', ''),
  ('Sony PTZ', '80x', ''),
  ('Marshall/AIDA', '95x', ''),
  ('Feed', '', '');
delete from crewdb.default_schedule;
insert into crewdb.default_schedule ("Sport Code", "Order", "Label", "Anchor", "Offset (±H:MM)", "Crew Call?", "Crew Call For", "Notes") values
  ('MBB', '1', 'Broadcast Crew Call', 'On-Air', '-5:00', 'Y', 'Broadcast, On-Site', ''),
  ('MBB', '2', 'Full Camera/Audio Fax', 'On-Air', '-4:45', 'N', '', ''),
  ('MBB', '3', 'Broadcast Crew Meal', 'On-Air', '-3:00', 'N', '', ''),
  ('MBB', '4', 'All Videoboard Crew Call, Transmission', 'On-Air', '-2:00', 'Y', 'Videoboard', ''),
  ('MBB', '5', 'Camera Meeting, Tape meeting in control room', 'On-Air', '-1:30', 'N', '', ''),
  ('MBB', '6', 'All crew headsets', 'On-Air', '-1:00', 'N', '', ''),
  ('MBB', '7', 'Announcers in position, Replay and Element Rehearsal', 'On-Air', '-0:30', 'N', '', ''),
  ('MBB', '8', 'Live on {NETWORK}', 'On-Air', '0:00', 'N', '', ''),
  ('MBB', '9', 'Tip Off', 'Tip/Game Time', '0:00', 'N', '', '');
delete from crewdb.locations;
insert into crewdb.locations ("Location", "Type", "Parent Venue", "Notes") values
  ('McLane Stadium', 'Venue', '', ''),
  ('Foster Pavilion', 'Venue', '', ''),
  ('Ferrell Center', 'Venue', '', ''),
  ('Magnolia Field at Baylor Ballpark', 'Venue', '', ''),
  ('Getterman Stadium', 'Venue', '', ''),
  ('Betty Lou Mays Field', 'Venue', '', ''),
  ('PCR A', 'Control Room', 'McLane Stadium', 'Used by A&T'),
  ('PCR B', 'Control Room', 'McLane Stadium', 'Network control room'),
  ('PCR C', 'Control Room', 'McLane Stadium', 'Used by commencement'),
  ('PCR D', 'Control Room', 'McLane Stadium', 'Videoboard control room');
alter table crewdb.roster add column if not exists "Name" text not null default '';
alter table crewdb.roster add column if not exists "Email" text not null default '';
alter table crewdb.roster add column if not exists "Phone" text not null default '';
alter table crewdb.roster add column if not exists "Title" text not null default '';
alter table crewdb.roster add column if not exists "Status" text not null default '';
alter table crewdb.roster add column if not exists "Editor" text not null default '';
alter table crewdb.roster add column if not exists "Admin" text not null default '';
alter table crewdb.roster add column if not exists "Hide Phone" text not null default '';
alter table crewdb.roster add column if not exists "Joined" text not null default '';
alter table crewdb.roster add column if not exists "Notes" text not null default '';
alter table crewdb.roster add column if not exists "Camera – Hard" text not null default '';
alter table crewdb.roster add column if not exists "Camera – Handheld" text not null default '';
alter table crewdb.roster add column if not exists "Camera – PTZ" text not null default '';
alter table crewdb.roster add column if not exists "Play by Play" text not null default '';
alter table crewdb.roster add column if not exists "Color Analyst" text not null default '';
alter table crewdb.roster add column if not exists "Reporter" text not null default '';
alter table crewdb.roster add column if not exists "Reporter PA" text not null default '';
alter table crewdb.roster add column if not exists "Producer" text not null default '';
alter table crewdb.roster add column if not exists "Director" text not null default '';
alter table crewdb.roster add column if not exists "TD" text not null default '';
alter table crewdb.roster add column if not exists "EIC" text not null default '';
alter table crewdb.roster add column if not exists "PCR E3" text not null default '';
alter table crewdb.roster add column if not exists "AD" text not null default '';
alter table crewdb.roster add column if not exists "Xpression" text not null default '';
alter table crewdb.roster add column if not exists "Assoc Prod" text not null default '';
alter table crewdb.roster add column if not exists "Scorebug" text not null default '';
alter table crewdb.roster add column if not exists "Tape Operator" text not null default '';
alter table crewdb.roster add column if not exists "A1" text not null default '';
alter table crewdb.roster add column if not exists "Shader" text not null default '';
alter table crewdb.roster add column if not exists "Ops Producer" text not null default '';
alter table crewdb.roster add column if not exists "On Site E2" text not null default '';
alter table crewdb.roster add column if not exists "A2/Utility" text not null default '';
alter table crewdb.roster add column if not exists "Utility" text not null default '';
alter table crewdb.roster add column if not exists "T Stats" text not null default '';
alter table crewdb.roster add column if not exists "O Stats" text not null default '';
alter table crewdb.roster add column if not exists "TOC" text not null default '';
alter table crewdb.roster add column if not exists "Tessera" text not null default '';
alter table crewdb.roster add column if not exists "BV Producer" text not null default '';
alter table crewdb.roster add column if not exists "BV TD" text not null default '';
alter table crewdb.roster add column if not exists "BV Tape" text not null default '';
delete from crewdb.roster;
insert into crewdb.roster ("Name", "Email", "Phone", "Title", "Status", "Editor", "Admin", "Hide Phone", "Joined", "Notes", "Camera – Hard", "Camera – Handheld", "Camera – PTZ", "Play by Play", "Color Analyst", "Reporter", "Reporter PA", "Producer", "Director", "TD", "EIC", "PCR E3", "AD", "Xpression", "Assoc Prod", "Scorebug", "Tape Operator", "A1", "Shader", "Ops Producer", "On Site E2", "A2/Utility", "Utility", "T Stats", "O Stats", "TOC", "Tessera", "BV Producer", "BV TD", "BV Tape") values
  ('Jordan Example', 'jordan.example@example.edu', '555-0101', 'Student', 'Active', 'N', 'N', 'N', '8/20/25', '', '9/6/25', '10/4/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Casey Sample', 'casey.sample@example.com', '555-0102', 'Freelance', 'Active', 'N', 'N', 'N', '9/1/24', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '3/1/23', '1/15/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '11/2/24', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Riley Demo', 'riley.demo@example.edu', '555-0103', 'Student', 'Active', 'N', 'N', 'Y', '8/18/26', '', 'NOT TRAINED', '9/12/26', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Morgan Staffer', 'morgan.staffer@example.edu', '555-0104', 'Staff', 'Active', 'Y', 'Y', 'N', '1/10/22', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '2/1/22', '2/1/22', '2/1/22', '2/1/22', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Taylor Newcomer', 'taylor.new@example.com', '555-0105', 'Freelance', 'Pending', 'N', 'N', 'N', '', 'Requested to join', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Avery Lens', 'avery.lens@example.edu', '555-0200', 'Student', 'Active', 'N', 'N', 'N', '8/20/25', '', '9/1/25', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Blake Fader', 'blake.fader@example.edu', '555-0201', 'Student', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Cameron Switch', 'cameron.switch@example.edu', '555-0202', 'Freelance', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Dana Replay', 'dana.replay@example.edu', '555-0203', 'Student', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Elliot Shade', 'elliot.shade@example.edu', '555-0204', 'Freelance', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Frankie Audio', 'frankie.audio@example.edu', '555-0205', 'Student', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Gray Graphics', 'gray.graphics@example.edu', '555-0206', 'Student', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Harper Stats', 'harper.stats@example.edu', '555-0207', 'Student', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Indy Utility', 'indy.utility@example.edu', '555-0208', 'Student', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED'),
  ('Jules Producer', 'jules.producer@example.edu', '555-0209', 'Staff', 'Active', 'N', 'N', 'N', '8/20/25', '', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', 'NOT TRAINED', '9/1/25', 'NOT TRAINED', 'NOT TRAINED');
delete from crewdb.game_positions;
insert into crewdb.game_positions ("Game Code", "Crew", "Order", "Slot Label", "Position", "Camera #", "Camera Position ID", "Camera Model", "Lens", "CCU", "Pathway Override", "Assigned Email", "Source", "Copied From", "Notes") values
  ('MBB_vs_MEM', 'Broadcast', '1', 'Producer', 'Producer', '', '', '', '', '', '', 'morgan.staffer@example.edu', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '2', 'Director', 'Director', '', '', '', '', '', '', 'casey.sample@example.com', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '3', 'TD', 'TD', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '4', 'EIC', 'EIC', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '5', 'PCR E3', 'PCR E3', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '6', 'AD', 'AD', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '7', 'Xpression', 'Xpression', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '8', 'Assoc Prod', 'Assoc Prod', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '9', 'Scorebug', 'Scorebug', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '10', 'Tape 1', 'Tape Operator', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '11', 'Tape 2', 'Tape Operator', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '12', 'Tape 3', 'Tape Operator', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '13', 'A1', 'A1', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '14', 'Shade1', 'Shader', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '15', 'Shade2', 'Shader', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '16', 'Ops Producer', 'Ops Producer', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '17', 'Ops Prod Training', 'Ops Prod Training', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Broadcast', '18', 'TD Standby', 'TD Standby', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '1', 'Play by Play', 'Play by Play', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '2', 'Color Analyst', 'Color Analyst', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '3', 'On Site E2', 'On Site E2', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '4', 'A2/Utility', 'A2/Utility', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '5', 'Camera 1', 'Camera Operator', '1', 'FP-01', 'GVG', '80x', 'CCU 1', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '6', 'Camera 2', 'Camera Operator', '2', 'FP-02', 'GVG', '95x', 'CCU 3', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '7', 'Camera 3', 'Camera Operator', '3', 'FP-03', 'GVG SSMO', '22x', 'CCU 9 (179)', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '8', 'Camera 4', 'Camera Operator', '4', 'FP-04', 'GVG SSMO', '22x', 'CCU 10 (179)', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '9', 'Camera 6', 'Camera Operator', '6', 'FP-05', 'GVG SSMO', '80x', 'CCU 11 (359)', '', 'jordan.example@example.edu', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '10', 'Camera 7', 'Camera Operator', '7', 'FP-06', 'GVG SSMO', '80x', 'CCU 12 (359)', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '11', 'Ronin', 'Camera Operator', '27', 'FP-24', 'Feed', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '12', 'Camera 20', 'Camera Operator', '20', 'FP-18', 'GVG', '17x', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '13', 'BV Cam 2', 'BV Camera Operator', '26', 'FP-23', 'GVG', '95x', 'CCU 4 (BV Cam 2)', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '14', 'BV Cam 3', 'BV Camera Operator', '23', 'FP-21', 'GVG', '22x', 'CCU 7 (BV Cam 3)', '', 'riley.demo@example.edu', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '15', 'BV Cam 4', 'BV Camera Operator', '24', 'FP-22', 'GVG', '22x', 'CCU 5 (BV Cam 4)', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '16', 'Utility 1', 'Utility', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '17', 'Utility 2', 'Utility', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '18', 'T Stats', 'T Stats', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'On-Site', '19', 'TOC', 'TOC', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Videoboard', '1', 'Tessera', 'Tessera', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Videoboard', '2', 'BV Producer', 'BV Producer', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Videoboard', '3', 'BV TD', 'BV TD', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Videoboard', '4', 'BV Tape 1', 'BV Tape', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_MEM', 'Videoboard', '5', 'BV Tape 2', 'BV Tape', '', '', '', '', '', '', '', 'Copied', '', ''),
  ('MBB_vs_COO', 'Broadcast', '1', 'Producer', 'Producer', '', '', '', '', '', '', 'jules.producer@example.edu', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '2', 'Director', 'Director', '', '', '', '', '', '', 'cameron.switch@example.edu', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '3', 'TD', 'TD', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '4', 'EIC', 'EIC', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '5', 'PCR E3', 'PCR E3', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '6', 'AD', 'AD', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '7', 'Xpression', 'Xpression', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '8', 'Assoc Prod', 'Assoc Prod', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '9', 'Scorebug', 'Scorebug', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '10', 'Tape 1', 'Tape Operator', '', '', '', '', '', '', 'dana.replay@example.edu', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '11', 'Tape 2', 'Tape Operator', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '12', 'Tape 3', 'Tape Operator', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '13', 'A1', 'A1', '', '', '', '', '', '', 'blake.fader@example.edu', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '14', 'Shade1', 'Shader', '', '', '', '', '', '', 'elliot.shade@example.edu', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '15', 'Shade2', 'Shader', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '16', 'Ops Producer', 'Ops Producer', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '17', 'Ops Prod Training', 'Ops Prod Training', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Broadcast', '18', 'TD Standby', 'TD Standby', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '1', 'Play by Play', 'Play by Play', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '2', 'Color Analyst', 'Color Analyst', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '3', 'On Site E2', 'On Site E2', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '4', 'A2/Utility', 'A2/Utility', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '5', 'Camera 1', 'Camera Operator', '1', 'FP-01', 'GVG', '80x', '', '', 'avery.lens@example.edu', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '6', 'Camera 2', 'Camera Operator', '2', 'FP-02', 'GVG', '95x', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '7', 'Camera 3', 'Camera Operator', '3', 'FP-03', 'GVG SSMO', '22x', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '8', 'Camera 4', 'Camera Operator', '4', 'FP-04', 'GVG SSMO', '22x', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '9', 'Camera 6', 'Camera Operator', '6', 'FP-05', 'GVG SSMO', '80x', '', '', 'jordan.example@example.edu', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '10', 'Camera 7', 'Camera Operator', '7', 'FP-06', 'GVG SSMO', '80x', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '11', 'Ronin', 'Camera Operator', '27', 'FP-24', 'Feed', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '12', 'Camera 20', 'Camera Operator', '20', 'FP-18', 'GVG', '17x', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '13', 'BV Cam 2', 'BV Camera Operator', '26', 'FP-23', 'GVG', '95x', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '14', 'BV Cam 3', 'BV Camera Operator', '23', 'FP-21', 'GVG', '22x', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '15', 'BV Cam 4', 'BV Camera Operator', '24', 'FP-22', 'GVG', '22x', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '16', 'Utility 1', 'Utility', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '17', 'Utility 2', 'Utility', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '18', 'T Stats', 'T Stats', '', '', '', '', '', '', 'harper.stats@example.edu', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'On-Site', '19', 'TOC', 'TOC', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Videoboard', '1', 'Tessera', 'Tessera', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Videoboard', '2', 'BV Producer', 'BV Producer', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Videoboard', '3', 'BV TD', 'BV TD', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Videoboard', '4', 'BV Tape 1', 'BV Tape', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', ''),
  ('MBB_vs_COO', 'Videoboard', '5', 'BV Tape 2', 'BV Tape', '', '', '', '', '', '', '', 'Copied', 'MBB_vs_MEM', '');
delete from crewdb.game_pov_cameras;
insert into crewdb.game_pov_cameras ("Game Code", "Order", "Camera #", "Camera Position ID", "Camera Model", "Lens", "FS", "Pathway Override", "Notes") values
  ('MBB_vs_MEM', '1', '13', 'FP-07', 'Marshall/AIDA', '', 'FS 20', '', ''),
  ('MBB_vs_MEM', '2', '15', 'FP-08', 'Marshall/AIDA', '', 'FS 21', '', ''),
  ('MBB_vs_MEM', '3', '11', 'FP-09', 'Sony PTZ', '', 'PTZ 3', '', ''),
  ('MBB_vs_MEM', '4', '10', 'FP-10', 'Sony PTZ', '', 'PTZ 2', '', ''),
  ('MBB_vs_MEM', '5', '12', 'FP-11', 'Marshall/AIDA', '', 'FS 17', '', ''),
  ('MBB_vs_MEM', '6', '8', 'FP-12', 'Marshall/AIDA', '', 'FS 22', '', ''),
  ('MBB_vs_MEM', '7', '9', 'FP-13', 'Marshall/AIDA', '', 'FS 23', '', ''),
  ('MBB_vs_MEM', '8', '18', 'FP-14', 'Marshall/AIDA', '', 'FS 7', '', ''),
  ('MBB_vs_MEM', '9', '19', 'FP-15', 'Marshall/AIDA', '', 'FS 8', '', ''),
  ('MBB_vs_MEM', '10', '14', 'FP-16', 'Marshall/AIDA', '', 'FS 26', '', ''),
  ('MBB_vs_MEM', '11', '17', 'FP-17', 'Feed', '', '', '', ''),
  ('MBB_vs_MEM', '12', '21', 'FP-19', 'Feed', '', 'FS 18', '', ''),
  ('MBB_vs_MEM', '13', '22', 'FP-20', 'Feed', '', 'FS 19', '', ''),
  ('MBB_vs_MEM', '14', '25', 'FP-25', 'Sony PTZ', '', 'PTZ 1', '', ''),
  ('MBB_vs_MEM', '15', '30', 'FP-26', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '1', '13', 'FP-07', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '2', '15', 'FP-08', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '3', '11', 'FP-09', 'Sony PTZ', '', '', '', ''),
  ('MBB_vs_COO', '4', '10', 'FP-10', 'Sony PTZ', '', '', '', ''),
  ('MBB_vs_COO', '5', '12', 'FP-11', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '6', '8', 'FP-12', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '7', '9', 'FP-13', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '8', '18', 'FP-14', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '9', '19', 'FP-15', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '10', '14', 'FP-16', 'Marshall/AIDA', '', '', '', ''),
  ('MBB_vs_COO', '11', '17', 'FP-17', 'Feed', '', '', '', ''),
  ('MBB_vs_COO', '12', '21', 'FP-19', 'Feed', '', '', '', ''),
  ('MBB_vs_COO', '13', '22', 'FP-20', 'Feed', '', '', '', ''),
  ('MBB_vs_COO', '14', '25', 'FP-25', 'Sony PTZ', '', '', '', ''),
  ('MBB_vs_COO', '15', '30', 'FP-26', 'Marshall/AIDA', '', '', '', '');
delete from crewdb.game_schedule;
insert into crewdb.game_schedule ("Game Code", "Order", "Label", "Anchor", "Offset (±H:MM)", "Fixed Time Override", "Crew Call?", "Crew Call For", "Source", "Notes") values
  ('MBB_vs_MEM', '1', 'Broadcast Crew Call', 'On-Air', '-5:00', '', 'Y', 'Broadcast, On-Site', 'Default', ''),
  ('MBB_vs_MEM', '2', 'Full Camera/Audio Fax', 'On-Air', '-4:45', '', 'N', '', 'Default', ''),
  ('MBB_vs_MEM', '3', 'Broadcast Crew Meal', 'On-Air', '-3:00', '', 'N', '', 'Default', ''),
  ('MBB_vs_MEM', '4', 'All Videoboard Crew Call, Transmission', 'On-Air', '-2:00', '', 'Y', 'Videoboard', 'Default', ''),
  ('MBB_vs_MEM', '5', 'Camera Meeting, Tape meeting in control room', 'On-Air', '-1:30', '', 'N', '', 'Default', ''),
  ('MBB_vs_MEM', '6', 'All crew headsets', 'On-Air', '-1:00', '', 'N', '', 'Default', ''),
  ('MBB_vs_MEM', '7', 'Announcers in position, Replay and Element Rehearsal', 'On-Air', '-0:30', '', 'N', '', 'Default', ''),
  ('MBB_vs_MEM', '8', 'Live on {NETWORK}', 'On-Air', '0:00', '', 'N', '', 'Default', ''),
  ('MBB_vs_MEM', '9', 'Tip Off', 'Tip/Game Time', '0:00', '', 'N', '', 'Default', ''),
  ('MBB_vs_COO', '1', 'Broadcast Crew Call', 'On-Air', '-5:00', '', 'Y', 'Broadcast, On-Site', 'Copied', ''),
  ('MBB_vs_COO', '2', 'Full Camera/Audio Fax', 'On-Air', '-4:45', '', 'N', '', 'Copied', ''),
  ('MBB_vs_COO', '3', 'Broadcast Crew Meal', 'On-Air', '-3:00', '', 'N', '', 'Copied', ''),
  ('MBB_vs_COO', '4', 'All Videoboard Crew Call, Transmission', 'On-Air', '-2:00', '', 'Y', 'Videoboard', 'Copied', ''),
  ('MBB_vs_COO', '5', 'Camera Meeting, Tape meeting in control room', 'On-Air', '-1:30', '', 'N', '', 'Copied', ''),
  ('MBB_vs_COO', '6', 'All crew headsets', 'On-Air', '-1:00', '', 'N', '', 'Copied', ''),
  ('MBB_vs_COO', '7', 'Announcers in position, Replay and Element Rehearsal', 'On-Air', '-0:30', '', 'N', '', 'Copied', ''),
  ('MBB_vs_COO', '8', 'Live on {NETWORK}', 'On-Air', '0:00', '', 'N', '', 'Copied', ''),
  ('MBB_vs_COO', '9', 'Tip Off', 'Tip/Game Time', '0:00', '', 'N', '', 'Copied', '');
delete from crewdb.game_strike;
insert into crewdb.game_strike ("Game Code", "Order", "Department", "Instruction") values
  ('MBB_vs_MEM', '1', 'Cameras', 'Turn away from the court and lock down'),
  ('MBB_vs_MEM', '2', 'Replay', 'Melt Event'),
  ('MBB_vs_MEM', '3', 'Audio', 'Stay Behind for Postgame Presser'),
  ('MBB_vs_COO', '1', 'Cameras', 'Turn away from the court and lock down'),
  ('MBB_vs_COO', '2', 'Replay', 'Melt Event'),
  ('MBB_vs_COO', '3', 'Audio', 'Stay Behind for Postgame Presser');
delete from crewdb.availability;
insert into crewdb.availability ("Game Code", "Email", "Status", "Note", "Updated At") values
  ('MBB_vs_MEM', 'jordan.example@example.edu', 'Available', 'Can stay for postgame', '11/20/26 2:05 PM'),
  ('MBB_vs_MEM', 'riley.demo@example.edu', 'Maybe', 'Class until 10 – could make 10:30 call', '11/21/26 9:40 AM'),
  ('MBB_vs_COO', 'avery.lens@example.edu', 'Available', '', '12/10/26 3:15 PM'),
  ('MBB_vs_COO', 'frankie.audio@example.edu', 'Available', 'Can do A2 or utility', '12/10/26 3:15 PM'),
  ('MBB_vs_COO', 'gray.graphics@example.edu', 'Maybe', 'Finals week – will confirm by Friday', '12/10/26 3:15 PM'),
  ('MBB_vs_COO', 'indy.utility@example.edu', 'Unavailable', 'Out of town', '12/10/26 3:15 PM'),
  ('MBB_vs_COO', 'riley.demo@example.edu', 'Available', '', '12/10/26 3:15 PM');
delete from crewdb.change_log;
insert into crewdb.change_log ("Timestamp", "User Email", "Action", "Game Code", "Tab", "Item", "Old Value", "New Value") values
  ('11/22/26 4:12 PM', 'morgan.staffer@example.edu', 'Assign', 'MBB_vs_MEM', 'Game Positions', 'Camera 6', '', 'jordan.example@example.edu'),
  ('11/21/26 9:40 AM', 'riley.demo@example.edu', 'Availability', 'MBB_vs_MEM', 'Availability', 'riley.demo@example.edu', 'Available', 'Maybe');
commit;
