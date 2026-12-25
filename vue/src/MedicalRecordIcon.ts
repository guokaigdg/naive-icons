import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MedicalRecordIcon = defineComponent({
  name: 'MedicalRecordIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '9', width: '31', height: '33', rx: '3', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '16', y: '6', width: '16', height: '9', rx: '3', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M24 20V30M19 25H29', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M17 36H31', fill: 'none', 'stroke-width': sw(3) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default MedicalRecordIcon;
